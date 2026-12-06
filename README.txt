TROKS DETAILING – KĀ REDIĢĒT MĀJASLAPU
======================================

SATURS (content.js) – atver ar Notepad vai jebkuru teksta redaktoru
  - cenas un pakalpojumi:  services  (p = cena; [4 cenas] = pēc auto izmēra; x = maksimālā cena)
  - atsauksmes:            reviews   (vārds, teksts)  + rating un reviewCount (piem. 159)
  - tālrunis, e-pasts, adrese, darba laiks, laika sloti
  - bieži uzdotie jautājumi: faq
  - sociālie tīkli: social

TULKOJUMI (i18n.js) – krievu un angļu valoda
  Katra rinda: "latviešu teksts": {"ru":"...","en":"..."}
  Ja maini latviešu tekstu content.js vai .html failos, nomaini arī atslēgu i18n.js,
  citādi šis teksts paliks latviski. Atsauksmes netiek tulkotas.

STATISTIKA (klikšķu uzskaite)
  content.js ieraksti ga4:'G-XXXXXXXXXX' (Google Analytics 4 ID).
  Tad parādīsies sīkdatņu paziņojums, un tiks skaitīti: zvani, SMS, WhatsApp, e-pasts,
  sociālie tīkli, karte, pierakstu iesūtīšana, foto pievienošana, valodas maiņa.

MEKLĒTĀJI (SEO)
  - sitemap.xml un robots.txt: jau gatavi (domēns troksdetailing.lv)
  - .htaccess: pārsūta vecās WordPress adreses uz jaunajām (Apache serveris)
  - ja maini reitingu/atsauksmju skaitu, atjauno arī JSON-LD bloku index.html (aggregateRating)
  - interneta lapas nosaukumi un apraksti: <title> un <meta name="description"> katrā .html failā

FOTO: mape foto/  (aizvieto ar saviem attēliem, saglabājot nosaukumus car1.jpg ... car11.jpg)

LAPAS: index.html, par-mums.html, cenas.html, darbi.html, kontakti.html
