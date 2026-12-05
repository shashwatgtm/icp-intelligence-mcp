"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countryName = exports.countryCode = exports.COUNTRY_ISO = exports.COUNTRIES = void 0;
exports.locationCountries = locationCountries;
exports.postingLocation = postingLocation;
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
ET|Ethiopia||Addis Ababa;Dire Dawa;Mekelle|
TZ|Tanzania||Dodoma;Dar es Salaam;Arusha;Mwanza|
UG|Uganda||Kampala;Entebbe;Jinja|
SN|Senegal||Dakar;Thies;Saint Louis|
CI|Cote d'Ivoire|Ivory Coast;Côte d’Ivoire|Yamoussoukro;Abidjan;Bouake|
DZ|Algeria||Algiers;Oran;Constantine|
TN|Tunisia||Tunis;Sfax;Sousse|
AO|Angola||Luanda;Huambo;Lobito|
BJ|Benin||Porto Novo;Cotonou;Parakou|
BW|Botswana||Gaborone;Francistown;Maun|
BF|Burkina Faso||Ouagadougou;Bobo Dioulasso|
BI|Burundi||Gitega;Bujumbura|
CV|Cabo Verde|Cape Verde|Praia;Mindelo|
CM|Cameroon||Yaounde;Douala;Bamenda|
CF|Central African Republic||Bangui;Bimbo|
TD|Chad||N'Djamena;Moundou|
KM|Comoros||Moroni;Mutsamudu|
CG|Republic of the Congo|Congo Brazzaville|Brazzaville;Pointe Noire|
CD|Democratic Republic of the Congo|DR Congo;Congo Kinshasa|Kinshasa;Lubumbashi;Goma|
DJ|Djibouti||Djibouti City;Ali Sabieh|
GQ|Equatorial Guinea||Malabo;Bata|
ER|Eritrea||Asmara;Massawa|
SZ|Eswatini|Swaziland|Mbabane;Lobamba;Manzini|
GA|Gabon||Libreville;Port Gentil|
GM|Gambia|The Gambia|Banjul;Serekunda|
GN|Guinea||Conakry;Kankan|
GW|Guinea-Bissau||Bissau;Bafata|
LS|Lesotho||Maseru;Teyateyaneng|
LR|Liberia||Monrovia;Gbarnga|
LY|Libya||Tripoli;Benghazi;Misrata|
MG|Madagascar||Antananarivo;Toamasina;Antsirabe|
MW|Malawi||Lilongwe;Blantyre;Mzuzu|
ML|Mali||Bamako;Sikasso|
MR|Mauritania||Nouakchott;Nouadhibou|
MU|Mauritius||Port Louis;Ebene;Curepipe|
MZ|Mozambique||Maputo;Beira;Nampula|
NA|Namibia||Windhoek;Walvis Bay;Swakopmund|
NE|Niger||Niamey;Zinder|
ST|Sao Tome and Principe|São Tomé and Príncipe|Sao Tome;Santo Antonio|
SC|Seychelles||Victoria;Anse Boileau|Mahe
SL|Sierra Leone||Freetown;Bo;Kenema|
SO|Somalia||Mogadishu;Hargeisa;Kismayo|
SS|South Sudan||Juba;Wau;Malakal|
SD|Sudan||Khartoum;Omdurman;Port Sudan|
TG|Togo||Lome;Sokode|
ZM|Zambia||Lusaka;Ndola;Kitwe|
ZW|Zimbabwe||Harare;Bulawayo;Mutare|
AL|Albania||Tirana;Durres|
ME|Montenegro||Podgorica;Niksic|
MK|North Macedonia||Skopje;Bitola|
BA|Bosnia and Herzegovina||Sarajevo;Banja Luka;Mostar|
MD|Moldova||Chisinau;Balti|
BY|Belarus||Minsk;Gomel;Brest|
RU|Russia|Russian Federation|Moscow;Saint Petersburg;Novosibirsk;Kazan|
AD|Andorra||Andorra la Vella;Escaldes Engordany|
MC|Monaco||Monaco;Monte Carlo|
LI|Liechtenstein||Vaduz;Schaan|
SM|San Marino||San Marino;Serravalle|
VA|Vatican City|Holy See|Vatican City|
GE|Georgia||Tbilisi;Batumi;Kutaisi|
AM|Armenia||Yerevan;Gyumri|
AZ|Azerbaijan||Baku;Ganja;Sumqayit|
LB|Lebanon||Beirut;Sidon;Byblos|
SY|Syria|Syrian Arab Republic|Damascus;Aleppo;Homs|
IQ|Iraq||Baghdad;Basra;Erbil|
IR|Iran|Islamic Republic of Iran|Tehran;Isfahan;Mashhad;Shiraz|
YE|Yemen||Sanaa;Sana'a;Aden;Taiz|
PS|Palestine|State of Palestine|Ramallah;Gaza;Bethlehem|
BN|Brunei||Bandar Seri Begawan;Kuala Belait|
KH|Cambodia||Phnom Penh;Siem Reap;Battambang|
LA|Laos|Lao People's Democratic Republic|Vientiane;Luang Prabang;Pakse|
MM|Myanmar|Burma|Naypyidaw;Yangon;Mandalay|
TL|Timor-Leste|East Timor|Dili;Baucau|
`;
exports.COUNTRIES = rows.trim().split('\n').map(row => { const [code, name, aliases, cities, regions] = row.split('|'); return { code, name, aliases: aliases.split(';').filter(Boolean), cities: cities.split(';').filter(Boolean), regions: regions.split(';').filter(Boolean) }; });
const key = (s) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
exports.COUNTRY_ISO = Object.fromEntries(exports.COUNTRIES.flatMap(c => [c.name, ...c.aliases].map(n => [n, c.code])));
const byCode = new Map(exports.COUNTRIES.map(c => [c.code, c.name]));
const byName = new Map(exports.COUNTRIES.flatMap(c => [c.name, ...c.aliases].map(n => [key(n), c.code])));
const countryCode = (text) => byCode.has(text.trim().toUpperCase()) ? text.trim().toUpperCase() : byName.get(key(text));
exports.countryCode = countryCode;
const countryName = (text) => byCode.get((0, exports.countryCode)(text) || '');
exports.countryName = countryName;
const terms = (words) => exports.COUNTRIES.map(c => ({ name: c.name, words: words(c).map(key).filter(w => w.length > 2).map(w => ` ${w} `) }));
const countryTerms = terms(c => [c.name, ...c.aliases]), placeTerms = terms(c => [...c.cities, ...c.regions]);
function locationCountries(text) {
    const exact = (0, exports.countryName)(text);
    if (exact)
        return [exact];
    const normalized = ` ${key(text)} `;
    const hits = (entries) => entries.filter(c => c.words.some(w => normalized.includes(w))).map(c => c.name);
    const explicit = hits(countryTerms);
    if (explicit.length)
        return explicit;
    const places = hits(placeTerms);
    if (places.length)
        return places;
    // Uppercase codes in separated location components; the word "in" is never India.
    return [...new Set(text.split(/[,;|/()\s]+/).filter(t => /^[A-Z]{2}$/.test(t)).map(exports.countryName).filter(Boolean))];
}
function postingLocation(...values) {
    const read = (v) => typeof v === 'string' ? [(0, exports.countryName)(v) || v] : v && typeof v === 'object' ? ['name', 'city', 'region', 'state', 'country', 'countryCode', 'addressLocality', 'addressRegion', 'addressCountry', 'postalAddress', 'address'].flatMap(k => read(v[k])) : [];
    return [...new Set(values.flatMap(read))].join(', ');
}
//# sourceMappingURL=country-evidence.js.map