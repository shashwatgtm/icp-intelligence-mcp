import { companyLookup, e, getText } from './lookup.ts';
import { remainingLookupMs, runWithinLookupBudget } from './lookup-budget.ts';

type Industry = { aliases: string[]; sic: string; nace: string; naics: string; label: string; usLabel: string };
// Explicit supported classifications. A seller must choose one of these industries;
// fuzzy keyword matches would silently change the population being counted.
export const SIZING_INDUSTRIES: Industry[] = [
  { aliases: ['it services','computer programming','software development','computer programming consultancy and related activities'], sic:'62', nace:'J62', naics:'5415', label:'Computer programming, consultancy and related activities', usLabel:'Computer Systems Design and Related Services' },
  { aliases: ['telecommunications','telecom'], sic:'61', nace:'J61', naics:'517', label:'Telecommunications', usLabel:'Telecommunications' },
  { aliases: ['food manufacturing','manufacture of food products'], sic:'10', nace:'C10', naics:'311', label:'Manufacture of food products', usLabel:'Food Manufacturing' },
  { aliases: ['building construction','construction of buildings'], sic:'41', nace:'F41', naics:'236', label:'Construction of buildings', usLabel:'Construction of Buildings' },
  { aliases: ['employment activities','staffing','recruitment agencies'], sic:'78', nace:'N78', naics:'5613', label:'Employment activities', usLabel:'Employment Services' },
  { aliases: ['education'], sic:'85', nace:'P85', naics:'61', label:'Education', usLabel:'Educational Services' },
  { aliases: ['accommodation','hotels and accommodation'], sic:'55', nace:'I55', naics:'721', label:'Accommodation', usLabel:'Accommodation' },
  { aliases: ['food and beverage service activities','food services','restaurants and catering'], sic:'56', nace:'I56', naics:'722', label:'Food and beverage service activities', usLabel:'Food Services and Drinking Places' },
  { aliases: ['fabricated metal manufacturing','manufacture of fabricated metal products'], sic:'25', nace:'C25', naics:'332', label:'Manufacture of fabricated metal products, except machinery and equipment', usLabel:'Fabricated Metal Product Manufacturing' },
];
const clean = (s: unknown) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export const sizingIndustry = (s: unknown) => SIZING_INDUSTRIES.find(x => x.aliases.some(a => clean(a) === clean(s)) || clean(x.label) === clean(s));
const EU: Record<string,string> = {austria:'AT',belgium:'BE',bulgaria:'BG',croatia:'HR',cyprus:'CY',czechia:'CZ','czech republic':'CZ',denmark:'DK',estonia:'EE',finland:'FI',france:'FR',germany:'DE',greece:'EL',hungary:'HU',ireland:'IE',italy:'IT',latvia:'LV',lithuania:'LT',luxembourg:'LU',malta:'MT',netherlands:'NL',poland:'PL',portugal:'PT',romania:'RO',slovakia:'SK',slovenia:'SI',spain:'ES',sweden:'SE'};
type Band = { low: number; high: number; label: string };
export function sizingBand(raw: unknown): Band | undefined {
  if (!raw || /^(all|total|all sizes|all employees)$/i.test(String(raw).trim())) return {low:0,high:Infinity,label:'all employment sizes'};
  const s=String(raw).replace(/,/g,'').replace(/employees?|people|staff/gi,'').trim();
  let m=s.match(/^(\d+)\s*(?:to|[-–—])\s*(\d+)$/i);
  if(m && +m[1]<=+m[2]) return {low:+m[1],high:+m[2],label:`${+m[1]}–${+m[2]} employees`};
  m=s.match(/^(\d+)\s*(?:\+|or more|and over)$/i); if(m)return {low:+m[1],high:Infinity,label:`${+m[1]}+ employees`};
  m=s.match(/^(?:under|less than|<)\s*(\d+)$/i); if(m&&+m[1]>0)return {low:0,high:+m[1]-1,label:`under ${+m[1]} employees`};
  return undefined;
}
type SizeRow = {low:number;high:number;code:string};
const UK_BANDS: SizeRow[] = [[0,4,'1'],[5,9,'2'],[10,19,'3'],[20,49,'4'],[50,99,'5'],[100,249,'6'],[250,499,'7'],[500,999,'8'],[1000,Infinity,'9']].map(([low,high,code])=>({low:+low,high:+high,code:String(code)}));
const EU_BANDS: SizeRow[] = [[0,9,'LT10'],[10,19,'10-19'],[20,49,'20-49'],[50,249,'50-249'],[250,Infinity,'GE250']].map(([low,high,code])=>({low:+low,high:+high,code:String(code)}));
function cover(band: Band, rows: SizeRow[]): SizeRow[] | undefined {
  let next=band.low; const selected:SizeRow[]=[];
  for(const row of [...rows].sort((a,b)=>a.low-b.low||b.high-a.high)) {
    if(row.low!==next||row.high>band.high)continue;
    selected.push(row);next=row.high+1;if(row.high===band.high)return selected;
  }
  return undefined;
}
// CSV parser keeps quoted commas and escaped quotes; Census chunks are joined at
// complete line boundaries before parsing, never treated as complete downloads.
export function csvRows(text: string): string[][] {
  const rows:string[][]=[];let row:string[]=[],cell='',quoted=false;
  for(let i=0;i<text.length;i++) {const ch=text[i];if(ch==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(ch===','&&!quoted){row.push(cell);cell='';}else if(ch==='\n'&&!quoted){row.push(cell.replace(/\r$/,''));rows.push(row);row=[];cell='';}else cell+=ch;}
  if(cell||row.length){row.push(cell.replace(/\r$/,''));rows.push(row);}return rows;
}
type Count = {count?:number;source:string;year?:string;code:string;label:string;url:string;why?:string};
const cache=new Map<string,{at:number;value:Count}>();
export const clearSizingCache=()=>cache.clear();
async function cached(key:string,work:()=>Promise<Count>):Promise<Count> {
  const old=cache.get(key);if(old&&Date.now()-old.at<600000)return {...old.value};
  const value=await work();if(value.count!==undefined){if(cache.size>=60)cache.delete(cache.keys().next().value!);cache.set(key,{at:Date.now(),value});}return value;
}
const numeric=(s:unknown)=>typeof s==='number'&&Number.isFinite(s)&&s>=0?s:typeof s==='string'&&/^\d+(?:\.\d+)?$/.test(s.trim())?Number(s):undefined;
async function nomis(ind:Industry,band:Band):Promise<Count> {
  const sizes=band.high===Infinity&&band.low===0?[{code:'0',low:0,high:Infinity}]:cover(band,UK_BANDS);
  const url=`https://www.nomisweb.co.uk/api/v01/dataset/NM_142_1.data.csv?geography=2092957697&industry=${146800640+Number(ind.sic)}&employment_sizeband=${sizes?.map(s=>s.code).join(',')||'0'}&legal_status=0&measures=20100&time=latest`;
  const base:Count={source:'ONS UK Business Counts via Nomis',code:`SIC 2007 ${ind.sic}`,label:ind.label,url};
  if(!sizes)return {...base,why:'exact employee band unavailable in this source'};
  const got=await getText(url,{timeoutMs:6500,maxBytes:200000});if(!got.ok)return {...base,why:'unavailable'};
  const [headers,...rows]=csvRows(got.text);if(!headers)return {...base,why:'unreadable CSV'};
  const records=rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]]))).filter(r=>r.OBS_VALUE!==undefined);
  const years=[...new Set(records.map(r=>r.DATE_NAME).filter(Boolean))].sort().reverse();
  for(const year of years){const selected=sizes.map(size=>records.filter(r=>r.DATE_NAME===year&&r.EMPLOYMENT_SIZEBAND===size.code&&r.GEOGRAPHY==='2092957697'&&r.INDUSTRY===String(146800640+Number(ind.sic))&&r.MEASURES==='20100'));if(selected.every(r=>r.length===1&&numeric(r[0].OBS_VALUE)!==undefined&&!/suppressed|missing/i.test(r[0].OBS_STATUS_NAME||'')))return {...base,year,count:selected.reduce((n,r)=>n+Number(r[0].OBS_VALUE),0)};}
  return {...base,why:'no complete unsuppressed count for the requested codes and size band'};
}
function jsonStatValue(data:any,geo:string,industry:string,size:string):{year:string;count:number}|undefined {
  if(!Array.isArray(data.id)||!Array.isArray(data.size))return;
  const index=(key:string)=>data.dimension?.[key]?.category?.index;
  const keys=(key:string)=>Array.isArray(index(key))?index(key):Object.keys(index(key)||{});
  const pos=(key:string,value:string)=>Array.isArray(index(key))?index(key).indexOf(value):index(key)?.[value];
  for(const year of keys('time').sort().reverse()) {
    const wanted:Record<string,string>={geo,nace_r2:industry,size_emp:size,indic_sbs:'ENT_NR',time:year,freq:'A'};let offset=0,valid=true;
    for(let i=0;i<data.id.length;i++){const key=data.id[i],value=wanted[key]??(data.size[i]===1?keys(key)[0]:undefined),p=pos(key,value);if(p===undefined||p<0){valid=false;break;}offset=offset*data.size[i]+p;}
    const count=valid&&!/c/i.test(String(data.status?.[offset]||''))?numeric(data.value?.[offset]):undefined;if(count!==undefined)return {year,count};
  }
}
async function eurostat(ind:Industry,band:Band,geo:string):Promise<Count> {
  const sizes=band.low===0&&band.high===Infinity?[{code:'TOTAL',low:0,high:Infinity}]:cover(band,EU_BANDS);
  const root=`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_sc_ovw?geo=${geo}&nace_r2=${ind.nace}&indic_sbs=ENT_NR&format=JSON&lang=EN`;
  const base:Count={source:'Eurostat Structural Business Statistics',code:`NACE Rev. 2 ${ind.nace}`,label:ind.label,url:root};
  if(!sizes)return {...base,why:'exact employee band unavailable in this source'};
  const results=await Promise.all(sizes.map(async s=>{const got=await getText(`${root}&size_emp=${s.code}`,{timeoutMs:6500,maxBytes:500000});try{return got.ok?jsonStatValue(JSON.parse(got.text),geo,ind.nace,s.code):undefined;}catch{return undefined;}}));
  if(results.every((r):r is {year:string;count:number}=>!!r)&&new Set(results.map(r=>r.year)).size===1)return {...base,year:results[0].year,count:results.reduce((n,r)=>n+r.count,0)};
  return {...base,why:'unavailable: no complete count for a single year and the exact size band'};
}
const SUSB='https://www2.census.gov/programs-surveys/susb/datasets/2021/us_state_naics_detailedsizes_2021.txt';
async function census(ind:Industry,band:Band):Promise<Count> {
  const base:Count={source:'US Census SUSB (national firms)',year:'2021',code:`2017 NAICS ${ind.naics}`,label:ind.usLabel,url:SUSB};
  let tail='',headers:string[]|undefined,found=false,complete=false;const rows:Record<string,string>[]=[];
  const chunk=262144;
  for(let start=0;start<4194304&&!complete&&remainingLookupMs(1000)>=1000;start+=chunk){
    const got=await getText(SUSB,{headers:{Range:`bytes=${start}-${start+chunk-1}`},maxBytes:chunk,timeoutMs:6500,retry:false});
    if(!got.ok||got.status!==206||!got.contentRange?.startsWith(`bytes ${start}-`))return {...base,why:'unavailable: source did not honor the requested HTTP Range'};
    tail+=got.text;const end=tail.lastIndexOf('\n');if(end<0)return {...base,why:'unreadable national block'};
    const part=tail.slice(0,end+1);tail=tail.slice(end+1);
    for(const row of csvRows(part)){
      if(!headers){headers=row.map(s=>s.replace(/^\uFEFF/,''));continue;}
      const r=Object.fromEntries(headers.map((h,i)=>[h,row[i]]));if(!r.STATE)continue;
      if(r.STATE!=='00'){complete=true;break;}
      if(r.NAICS===ind.naics){found=true;rows.push(r);}else if(found){complete=true;break;}
    }
  }
  if(!found||!complete)return {...base,why:'unavailable: needed national NAICS block did not complete within the lookup budget'};
  if(band.low===0&&band.high===Infinity){const totals=rows.filter(r=>r.ENTRSIZE==='01');const count=totals.length===1?numeric(totals[0].FIRM):undefined;return count===undefined?{...base,why:'unavailable: national firm count is suppressed or missing'}:{...base,count};}
  const sizes=rows.flatMap(r=>{const label=r.ENTRSIZEDSCR.replace(/^\d+\s*:\s*/,'').replace(/,/g,'').replace(/employees?/gi,'').trim();const b=sizingBand(label);return b&&r.ENTRSIZE!=='01'&&numeric(r.FIRM)!==undefined?[{...b,code:r.ENTRSIZE,count:Number(r.FIRM)}]:[];});
  const chosen=cover(band,sizes);return chosen?{...base,count:chosen.reduce((n,r)=>n+sizes.find(s=>s.code===r.code)!.count,0)}:{...base,why:'exact employee band unavailable or suppressed in this source'};
}
export async function officialCount(ind:Industry,band:Band,region:string):Promise<Count> {
  const r=clean(region),geo=EU[r]||Object.values(EU).find(x=>x.toLowerCase()===r);
  const work=/^(uk|united kingdom)$/.test(r)?()=>nomis(ind,band):/^(us|usa|united states|united states of america)$/.test(r)?()=>census(ind,band):geo?()=>eurostat(ind,band,geo):undefined;
  if(!work)return {source:'none',code:'',label:'',url:'',why:`No free official count is read for ${region||'an unspecified country'}.`};
  return cached([r,ind.sic,band.low,band.high].join(':'),()=>runWithinLookupBudget(6900,work,()=>({source:'official count source',code:'',label:'',url:'',why:'unavailable within the lookup budget'})));
}
export async function marketSizing(a:Record<string,unknown>) {
  const ind=sizingIndustry(a.industry),band=sizingBand(a.company_size),region=String(a.country_or_region||'');
  const supplied=numeric(a.total_potential_companies),acv=numeric(a.average_contract_value);
  const names=[...new Set((Array.isArray(a.named_accounts)?a.named_accounts:[]).filter((n):n is string=>typeof n==='string'&&!!n.trim()).map(n=>n.trim().toLowerCase()))];
  const verify=async()=>{let verified=0,checked=0;for(const name of names){if(remainingLookupMs(1200)<1200)break;const c=await runWithinLookupBudget(1200,()=>companyLookup(name.includes('.')?undefined:name,name.includes('.')?name:undefined,{signals:false,maxPages:0,budgetMs:1100}),()=>undefined);checked++;if(c&&!c.refused&&!c.identityUnresolved&&!c.ambiguous?.length&&c.facts.length&&c.ties.how.length)verified++;}return {verified,checked};};
  const [official,named]=await Promise.all([supplied===undefined&&ind&&band&&region?officialCount(ind,band,region):Promise.resolve(undefined),runWithinLookupBudget(6900,verify,()=>({verified:0,checked:0}))]);
  const lines=['## TAM, SAM and SOM',''];let count=supplied,kind="seller's figure";
  if(official){if(official.count!==undefined){count=official.count;kind='official count';lines.push(`Official count: ${official.count.toLocaleString('en-US')} firms; ${e(official.source)}, year ${official.year}; ${e(official.code)} — ${e(official.label)}; ${e(band!.label)}. [Source](${official.url})`);}else lines.push(e(official.why||'Official count unavailable.'));}
  if(!ind && (supplied===undefined || a.industry))lines.push('Industry words map to no supported official code. Please give the buyers’ industry, for example IT services, telecommunications, food manufacturing or accommodation.');
  if(!region && supplied===undefined)lines.push('Please give country_or_region for an official count.');
  if(!band && supplied===undefined)lines.push('Employee band could not be parsed. Give an exact band, for example 50 to 249 employees.');
  if(region && official?.source!=='none' && !EU[clean(region)] && !Object.values(EU).some(x=>x.toLowerCase()===clean(region)) && !/^(uk|united kingdom|us|usa|united states|united states of america)$/.test(clean(region)))lines.push(`No free official count is read for ${e(region)}.${supplied!==undefined ? " Using the seller's figure." : ''}`);
  if(official?.count!==undefined && official.source.includes('Nomis'))lines.push('Population: VAT/PAYE registered enterprises; unregistered businesses are not included.');
  if(names.length)lines.push(`Named list: ${names.length} unique accounts (seller's figure); ${named.verified} verified from existing company lookup, ${named.checked} checked. Unchecked accounts are unverified. This list is not an official market count.`);
  if(count===undefined)lines.push("TAM, SAM and SOM unavailable: supply total_potential_companies (seller's figure) or a supported country, industry and employee band. No company count has been invented.");
  else if(!acv)lines.push('Supply average_contract_value as a positive annual USD amount.');
  else {
    const share=numeric(a.icp_percentage)??30,win=numeric(a.year1_market_share_target)??3,shareKind=a.icp_percentage===undefined?'example assumption':"seller's figure",winKind=a.year1_market_share_target===undefined?'example assumption':"seller's figure";
    const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:6});
    lines.push(`TAM = ${fmt(count)} firms (${kind}) × $${fmt(acv)} annual contract value (seller's figure) = $${fmt(count*acv)} per year (calculated).`,
      `SAM firms = ${fmt(count)} (${kind}) × ${share}% (${shareKind}) = ${fmt(count*share/100)} (calculated). SAM = $${fmt(count*acv)} × ${share}% = $${fmt(count*acv*share/100)} per year (calculated).`,
      `SOM firms = ${fmt(count*share/100)} × ${win}% year 1 share (${winKind}) = ${fmt(count*share*win/10000)} (calculated). SOM = $${fmt(count*acv*share/100)} × ${win}% = $${fmt(count*acv*share*win/10000)} per year (calculated).`,
      'Fractional company counts are planning arithmetic, not verified attainable sales.');
  }
  return {text:lines.join('\n\n')+'\n',found:official?.count===undefined?named.verified:named.verified+1,companies:1};
}
