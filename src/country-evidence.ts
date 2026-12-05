// Offline geographic vocabulary shared by account identity and posting locations.
// Each supported country has capitals/main cities; broad multinational regions do not prove a country.
const rows = `
US|United States|United States of America;USA;U.S.;U.S.A.|Washington;Washington DC;New York;San Francisco;Seattle;Austin;Boston;Chicago;Los Angeles;Denver;Atlanta;Miami;Dallas;Houston;San Jose;San Diego;Portland;Philadelphia|California;Texas;New York State;Bay Area;Silicon Valley
GB|United Kingdom|UK;Britain;Great Britain|London;Manchester;Edinburgh;Bristol;Birmingham;Leeds;Glasgow;Cardiff;Belfast;Cambridge|England;Scotland;Wales;Northern Ireland
DE|Germany|Deutschland|Berlin;Munich;München;Hamburg;Frankfurt;Cologne;Köln;Stuttgart;Düsseldorf;Dusseldorf;Leipzig|Bavaria;Bayern;Hesse;North Rhine Westphalia
FR|France||Paris;Lyon;Marseille;Toulouse;Nantes;Lille;Bordeaux;Nice|Ile de France;Île de France;Brittany
IN|India||New Delhi;Delhi;Mumbai;Bengaluru;Bangalore;Hyderabad;Pune;Chennai;Gurgaon;Gurugram;Noida;Kolkata;Ahmedabad;Kochi;Coimbatore|Karnataka;Maharashtra;Tamil Nadu;Telangana;Kerala;West Bengal
AE|United Arab Emirates|UAE|Abu Dhabi;Dubai;Sharjah;Ajman;Ras Al Khaimah|
SA|Saudi Arabia|KSA|Riyadh;Jeddah;Dammam;Dhahran;Khobar|
SG|Singapore||Singapore|
IE|Ireland|Republic of Ireland|Dublin;Cork;Galway;Limerick|
NL|Netherlands|Kingdom of the Netherlands;The Netherlands|Amsterdam;Rotterdam;Utrecht;The Hague;Eindhoven|North Holland;South Holland
JO|Jordan||Amman;Zarqa;Irbid|
EG|Egypt||Cairo;Alexandria;Giza|
KW|Kuwait||Kuwait City;Hawalli;Salmiya|
ID|Indonesia||Jakarta;Surabaya;Bandung;Medan;Denpasar|Bali;West Java
AU|Australia||Canberra;Sydney;Melbourne;Brisbane;Perth;Adelaide|New South Wales;Queensland;Western Australia
CA|Canada||Ottawa;Toronto;Vancouver;Montreal;Montréal;Calgary;Edmonton;Waterloo;Quebec City|Ontario;Quebec;Québec;British Columbia;Alberta
JP|Japan||Tokyo;Osaka;Yokohama;Nagoya;Kyoto;Fukuoka|
ES|Spain|España|Madrid;Barcelona;Valencia;Seville;Bilbao|Catalonia;Catalunya;Andalusia
IT|Italy|Italia|Rome;Roma;Milan;Milano;Turin;Torino;Naples;Bologna|Lombardy;Lombardia;Lazio
SE|Sweden|Sverige|Stockholm;Gothenburg;Göteborg;Malmo;Malmö;Uppsala|Skåne;Scania
CH|Switzerland||Bern;Berne;Zurich;Zürich;Geneva;Genève;Lausanne;Basel|Vaud
IL|Israel||Jerusalem;Tel Aviv;Haifa;Herzliya|
BR|Brazil|Brasil|Brasilia;Brasília;São Paulo;Sao Paulo;Rio de Janeiro;Belo Horizonte;Curitiba;Porto Alegre|
CN|People's Republic of China|China;PRC|Beijing;Shanghai;Shenzhen;Guangzhou;Hangzhou;Chengdu;Wuhan|Guangdong;Zhejiang
HK|Hong Kong||Hong Kong;Kowloon|New Territories
MY|Malaysia||Kuala Lumpur;Putrajaya;George Town;Penang;Johor Bahru;Cyberjaya|Selangor
PH|Philippines||Manila;Quezon City;Makati;Taguig;Cebu;Davao|Metro Manila
VN|Vietnam|Viet Nam|Hanoi;Ho Chi Minh City;Saigon;Da Nang|
TH|Thailand||Bangkok;Chiang Mai;Phuket|
ZA|South Africa||Pretoria;Cape Town;Johannesburg;Durban;Bloemfontein|Gauteng;Western Cape
NG|Nigeria||Abuja;Lagos;Port Harcourt;Ibadan|
KE|Kenya||Nairobi;Mombasa;Kisumu|
MX|Mexico|México|Mexico City;Ciudad de Mexico;Guadalajara;Monterrey;Puebla|
BE|Belgium||Brussels;Bruxelles;Antwerp;Antwerpen;Ghent;Gent;Leuven|
DK|Denmark||Copenhagen;København;Aarhus;Odense;Aalborg|
NO|Norway||Oslo;Bergen;Trondheim;Stavanger|
FI|Finland||Helsinki;Espoo;Tampere;Turku;Oulu|
PL|Poland||Warsaw;Warszawa;Krakow;Kraków;Wroclaw;Wrocław;Gdansk;Gdańsk;Poznan|Masovia
AT|Austria||Vienna;Wien;Graz;Linz;Salzburg|
PT|Portugal||Lisbon;Lisboa;Porto;Braga|
NZ|New Zealand||Wellington;Auckland;Christchurch;Hamilton|
QA|Qatar||Doha;Al Rayyan|
BH|Bahrain||Manama;Muharraq|
OM|Oman||Muscat;Salalah;Sohar|
TR|Turkey|Türkiye;Turkiye|Ankara;Istanbul;İstanbul;Izmir;Bursa|
KR|South Korea|Republic of Korea|Seoul;Busan;Incheon;Daejeon;Pangyo|
LU|Luxembourg||Luxembourg City;Esch sur Alzette|
EE|Estonia||Tallinn;Tartu|
CZ|Czech Republic|Czechia|Prague;Praha;Brno;Ostrava|
GR|Greece||Athens;Thessaloniki;Patras|
PK|Pakistan||Islamabad;Karachi;Lahore;Rawalpindi|
BD|Bangladesh||Dhaka;Chittagong;Chattogram;Sylhet|
LK|Sri Lanka||Sri Jayawardenepura Kotte;Colombo;Kandy|
AR|Argentina||Buenos Aires;Cordoba;Córdoba;Rosario|
CL|Chile||Santiago;Valparaiso;Concepcion|
CO|Colombia||Bogota;Bogotá;Medellin;Medellín;Cali;Barranquilla|
PE|Peru|Perú|Lima;Arequipa;Trujillo|
UY|Uruguay||Montevideo;Salto|
RO|Romania||Bucharest;Bucuresti;Cluj Napoca;Timisoara;Iasi|
UA|Ukraine||Kyiv;Kiev;Lviv;Kharkiv;Odesa|
HU|Hungary||Budapest;Debrecen;Szeged|
TW|Taiwan||Taipei;Hsinchu;Taichung;Kaohsiung|
KY|Cayman Islands||George Town;West Bay|Grand Cayman
BM|Bermuda||Hamilton;Saint George|
GH|Ghana||Accra;Kumasi;Tema|
RW|Rwanda||Kigali;Huye|
MA|Morocco||Rabat;Casablanca;Marrakesh;Tangier|
IS|Iceland||Reykjavik;Reykjavík;Akureyri|
LT|Lithuania||Vilnius;Kaunas;Klaipeda|
LV|Latvia||Riga;Daugavpils|
HR|Croatia||Zagreb;Split;Rijeka|
SK|Slovakia||Bratislava;Kosice;Košice|
SI|Slovenia||Ljubljana;Maribor|
BG|Bulgaria||Sofia;Plovdiv;Varna|
RS|Serbia||Belgrade;Beograd;Novi Sad|
CY|Cyprus||Nicosia;Limassol;Larnaca|
MT|Malta||Valletta;Sliema;Birkirkara;Saint Julians|
`;
export const COUNTRIES = rows.trim().split('\n').map(row => { const [code, name, aliases, cities, regions] = row.split('|'); return { code, name, aliases: aliases.split(';').filter(Boolean), cities: cities.split(';').filter(Boolean), regions: regions.split(';').filter(Boolean) }; });
const key = (s: string) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const COUNTRY_ISO: Record<string, string> = Object.fromEntries(COUNTRIES.flatMap(c => [c.name, ...c.aliases].map(n => [n, c.code])));
export const countryCode = (text: string) => COUNTRIES.find(c => c.code === text.trim().toUpperCase() || [c.name, ...c.aliases].some(n => key(n) === key(text)))?.code;
export const countryName = (text: string) => COUNTRIES.find(c => c.code === countryCode(text))?.name;
export function locationCountries(text: string): string[] {
  const exact = countryName(text); if (exact) return [exact];
  const normalized = ` ${key(text)} `;
  const hits = (words: (c: typeof COUNTRIES[number]) => string[]) => COUNTRIES.filter(c => words(c).some(w => key(w).length > 2 && normalized.includes(` ${key(w)} `))).map(c => c.name);
  const explicit = hits(c => [c.name, ...c.aliases]); if (explicit.length) return explicit;
  const places = hits(c => [...c.cities, ...c.regions]); if (places.length) return places;
  // Uppercase codes in separated location components; the word "in" is never India.
  return [...new Set(text.split(/[,;|/()\s]+/).filter(t => /^[A-Z]{2}$/.test(t)).map(countryName).filter(Boolean))] as string[];
}
export function postingLocation(...values: unknown[]): string {
  const read = (v: unknown): string[] => typeof v === 'string' ? [countryName(v) || v] : v && typeof v === 'object' ? ['name','city','region','state','country','countryCode','addressLocality','addressRegion','addressCountry','postalAddress','address'].flatMap(k => read((v as Record<string, unknown>)[k])) : [];
  return [...new Set(values.flatMap(read))].join(', ');
}
