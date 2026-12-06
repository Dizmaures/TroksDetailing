/* ===========================================================
   TROKS DETAILING – SATURS (rediģē šo failu)
   Cenas, pakalpojumi, atsauksmes, kontakti un BUJ atrodas šeit.
   Tulkojumi (RU/EN) ir failā i18n.js.
   =========================================================== */
window.SITE={
  phone:'+37125242534', phoneShow:'+371 25 24 25 34', whatsapp:'37125242534',
  email:'troksdetailing@gmail.com',
  address:'Rīga, Jūrkalnes iela 62, vārti 35', addressShort:'Rīga, Jūrkalnes iela 62',
  hours:'P–Pk 09:00–18:00', hoursWeekend:'S–Sv pēc vienošanās',
  slots:['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00'],
  rating:'5.0', reviewCount:159,
  ga4:'',                       // ieliec Google Analytics ID, piem. 'G-XXXXXXXXXX'
  placeId:'ChIJVb-o4wPP7kYRqzAqM91QABE',
  social:[
    ['Instagram','https://www.instagram.com/troksdetailing/','ig','@troksdetailing'],
    ['Facebook','https://www.facebook.com/profile.php?id=61551633792601','fb','Troks Detailing'],
    ['TikTok','https://www.tiktok.com/@troks.detailing','tt','@troks.detailing']
  ],
  sizes:['Sedans','Universālis','SUV','Lielie džipi'],
  groups:[['pul','Pulēšana'],['ker','Keramika'],['int','Interjers'],['kop','Kopšana']],
  /* p = cena (viena vai 4 cenas pēc auto izmēra), x = maksimālā cena (ja ir diapazons) */
  services:[
    {id:'p1',g:'pul',n:'Saudzīgā pulēšana',d:'Atsvaidzina spīdumu, nonāk minimāli lakas.',p:[300,320,350,400]},
    {id:'p2',g:'pul',n:'Dziļā pulēšana',d:'Vairākas kārtas, lai pazustu vairums švīku.',p:[400,450,500,550]},
    {id:'p3',g:'pul',n:'Lukturu pulēšana',d:'Atjauno mirdzumu un redzamību.',p:50},
    {id:'k1',g:'ker',n:'Comfort keramika',d:'Izturīga jebkurā gadalaikā, viegli mazgāt.',p:[180,200,230,250]},
    {id:'k2',g:'ker',n:'Premium keramika',d:'Labākais hidrofobais efekts un izturība.',p:[300,350,400,450]},
    {id:'k3',g:'ker',n:'Keramika vējstiklam',d:'Ūdens un sniegs noslīd, vieglāk atkausēt.',p:100},
    {id:'i1',g:'int',n:'Salona virsmu tīrīšana',d:'Paneļi, pogas, stūre, durvju apšuvumi, stikli.',p:100},
    {id:'i2',g:'int',n:'Putekļu un smilšu izsūkšana',d:'Grīda, sēdekļi, paneļi.',p:30},
    {id:'i3',g:'int',n:'Ādas sēdekļu tīrīšana',d:'5 sēdekļi 100 €, 7 sēdekļi 140 €.',p:100,x:140},
    {id:'i4',g:'int',n:'Auduma sēdekļu mazgāšana',d:'Šampūns un izsūknēšana. 5 sēd. 200 €, 7 sēd. 280 €.',p:200,x:280},
    {id:'i5',g:'int',n:'Grīdas un tepiķu mazgāšana',d:'Šampūns, izsūknēšana, žāvēšana.',p:120},
    {id:'w1',g:'kop',n:'Auto mazgāšana',d:'Droša mazgāšana ar saudzīgiem līdzekļiem.',p:[25,30,35,40]},
    {id:'w2',g:'kop',n:'Dekontaminācija',d:'Bitums, dzelzs daļiņas, minerāli, sintētiskais māls.',p:[100,110,120,150]},
    {id:'w3',g:'kop',n:'Dekontaminācija + vasks',d:'Vasks darbojas līdz 6 mēnešiem.',p:[150,160,170,200]},
    {id:'w4',g:'kop',n:'Keramiskais vasks virsbūvei',d:'Spīdums un aizsardzība līdz 6 mēnešiem.',p:[50,60,70,80]},
    {id:'w5',g:'kop',n:'Vasks diskiem',d:'Bremžu putekļi vieglāk nomazgājami.',p:30}
  ],
  reviews:[
    ['Rūdolfs M.','Labs, kvalitatīvs serviss, viss augstākajā līmenī gan pret auto, gan pret klientu. Patīkamas, jaunas telpas.'],
    ['Pavels B.','Viss izdarīts tā, kā vienojāmies: ātri, precīzi un skaisti. Vēl apvilka lukturus un rokturus aizsargplēvē. Laba cena un pareiza pieeja.'],
    ['Martins B.','Esmu ļoti apmierināts. Auto izskatās kā tikko nomazgāts, lai gan jau pāris dienas braucu pa rudenīgajām, dubļainajām Rīgas ielām. Viegla komunikācija ar meistaru, darbs ātri un rūpīgi.'],
    ['Jānis J.','Meistars strādā ar sirdi un dvēseli. Jau trīs auto esmu uzticējis Troks Detailing un katru reizi esmu ļoti apmierināts.'],
    ['Sarmīte L.','Rekomendēju! Auto spīd un ir aizsargāts no netīrumiem un sāļiem. Telpas jaunas un tīras, īpašnieks profesionāls un pats veic visus darbus. Darbs kvalitatīvs un ātrs, auto nav jāatstāj uz 3–4 dienām.'],
    ['Andris G.','Ātri un kvalitatīvi.']
  ],
  faq:[
    ['Cik ilgi auto jāatstāj?','Darbus veicam ātri, parasti auto nav jāatstāj uz 3–4 dienām. Precīzu laiku pasakām pēc apskates.'],
    ['Vai pirms keramikas vajag pulēšanu?','Ja krāsai ir švīkas vai oksidācija, jā. Pirms keramikas vienmēr veicam mazgāšanu, dekontamināciju un attaukošanu.'],
    ['Cik ilgi kalpo keramika?','No 6–12 mēnešiem līdz 3–5 gadiem premium klases pārklājumam.'],
    ['Vai var dalīt maksājumu?','Jā, bez procentiem 3 vai 6 daļās.'],
    ['Vai varu saņemt cenu pēc foto?','Jā. Pieteikuma formā pievieno auto bildes, un meistars sniegs orientējošu cenu. Precīzu cenu pasaka pēc apskates.']
  ]
};
