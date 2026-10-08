"""Data for the Casa Casso (Conacul Ianușevschi–Donici) project, transcribed from
documents/Raport_financiar_Casa_Casso.docx (report date 07.10.2026).

Same conventions as kligman_data.py: unit prices are EUR in the report and converted to MDL
bani with the report's planning rate; category budgets are the MDL figures from the report's
per-category summary (with overhead and VAT).
"""

RATE = 20.1669
RATE_DATE = "2026-09-24"


def mdl(value: float) -> int:
    """MDL (major units) -> bani."""
    return round(value * 100)


def eur(value: float) -> int:
    """EUR -> MDL bani at the planning rate."""
    return round(value * RATE * 100)


def item(name, description, qty, unit, unit_cost_eur, total_eur, basis="assumption"):
    return {
        "name": name,
        "description": description,
        "quantity": qty,
        "unit": unit,
        "unit_cost": eur(unit_cost_eur),
        "total": eur(total_eur),
        "basis": basis,
    }


# (key, name, budget in MDL incl. overhead and VAT, net EUR per the report, items)
CATEGORIES = [
    ("A", "Cercetare și proiectare", 5_105_049, 210_950, [
        item("Expertiză tehnică", "Structură, zidărie, planșee, acoperiș; lucrările din 2008–2010 sunt nefinalizate", 1, "set", 18000, 18000),
        item("Releveu arhitectural", "Planuri, secțiuni, fațade la 1:50", 1300, "m²", 6.5, 8450),
        item("Scanare 3D și fotogrammetrie", "Nor de puncte: portal, fațade, console, zid de piatră", 1, "lot", 14000, 14000),
        item("Cercetare istorică și arhivistică", "Arhive MD/RO/RU, fotografii istorice, planurile lui Bernardazzi", 1, "lot", 9000, 9000),
        item("Studiu stratigrafic și analiza materialelor", "Mortare, piatră, tencuieli, culoare originală a fațadei", 1, "lot", 14000, 14000),
        item("Studiu geotehnic", "Foraje, umiditate, fundații și subsol", 1, "lot", 6500, 6500),
        item("Proiect de restaurare", "Execuție + deviz; calibrat pe licitația Ministerului Culturii (2,1 mil. MDL)", 1, "lot", 36000, 36000),
        item("Proiect de arhitectură", "Funcțiune, accesibilitate, curte", 1, "lot", 20000, 20000),
        item("Proiect de structură/rezistență", "Consolidare și antiseismic", 1, "lot", 20000, 20000),
        item("Proiect de instalații", "Electrice, termice, ventilare, PSI, securitate", 1, "lot", 28000, 28000),
        item("Documentație pentru autorizare și avize", "CNMI, urbanism, PSI, verificări", 1, "lot", 12000, 12000),
        item("Diriginte de proiect / coordonare proiectare", "Coordonarea proiectanților, verificarea documentației înainte de avizare", 1, "lot", 9000, 9000),
        item("Consultanță de specialitate", "Restaurator-expert atestat, istoric de artă, specialist în piatră", 1, "lot", 16000, 16000),
    ]),
    ("B", "Lucrări de urgență", 4_994_647, 176_400, [
        item("Securizarea șantierului și paza", "Pază 24/7; reper: 720.000 MDL/an în 2026 pentru clădirea în conservare", 24, "lună", 1500, 36000),
        item("Schele (fațade și coronament)", "Închiriere + montaj 18–24 luni", 1100, "m²", 24, 26400),
        item("Închiderea golurilor și protecția tâmplăriei", "Panouri pe goluri, protejarea portalului și a ușii", 1, "lot", 12000, 12000),
        item("Protecție împotriva ploii", "Acoperire provizorie a acoperișului și coronamentului", 1, "lot", 24000, 24000),
        item("Drenaj temporar", "Rigole și evacuarea apei departe de soclu", 1, "lot", 9000, 9000),
        item("Consolidări provizorii", "Sprijiniri, tiranți provizorii", 1, "lot", 25000, 25000),
        item("Protejarea elementelor decorative", "Cutii de protecție pentru portal, coloane, console, panouri decorative din soclu", 1, "lot", 24000, 24000),
        item("Evacuarea materialelor degradate și a intervențiilor incompatibile", "Moloz, tencuieli cu ciment, rămășițe din lucrările din 2008–2010, graffiti", 1, "lot", 20000, 20000),
    ]),
    ("C", "Consolidare structurală", 12_125_611, 428_250, [
        item("Consolidarea fundațiilor", "Subzidiri locale, injecții, hidroizolație orizontală", 120, "m", 600, 72000),
        item("Consolidarea zidăriei", "Zidărie de piatră și cărămidă; injecții cu mortar de var", 1000, "m²", 85, 85000),
        item("Reparația fisurilor", "Cusături și injecții compatibile", 300, "m", 60, 18000),
        item("Pereți portanți (intervenții locale)", "Zone cu degradări, goluri vechi", 450, "m²", 100, 45000),
        item("Planșee", "Pierdute în al Doilea Război Mondial; refacerea din 2008–2010 trebuie verificată", 650, "m²", 105, 68250),
        item("Grinzi, arce și elemente structurale", "Arcele ferestrelor, arcada cu coloane doric, buiandrugi", 1, "lot", 18000, 18000),
        item("Scări (consolidare)", "Scări interioare și trepte de piatră ale portalului", 1, "lot", 14000, 14000),
        item("Consolidări antiseismice", "Soluții minime, reversibile; doar dacă expertiza le recomandă", 1, "lot", 70000, 70000),
        item("Injectări (mortar de var)", "Injecții în fisuri și goluri din zidărie", 1, "lot", 20000, 20000),
        item("Tiranți și elemente metalice", "Tiranți din inox la arce și colțuri, dacă expertiza îi recomandă", 1, "lot", 18000, 18000),
    ]),
    ("D", "Acoperiș", 5_289_683, 186_820, [
        item("Șarpantă", "Restaurare/refacere; forma istorică se stabilește din fotografii și arhivă", 750, "m²", 90, 67500),
        item("Tratament lemn", "Antifungic/ignifug, 2 straturi", 750, "m²", 9, 6750),
        item("Învelitoare compatibilă", "Tablă fălțuită/țiglă după modelul istoric", 750, "m²", 75, 56250),
        item("Hidroizolație, ventilare, termoizolație", "Membrane permeabile la vapori", 750, "m²", 32, 24000),
        item("Coșuri decorative", "Reconstrucție după fotografia istorică", 2, "buc", 6000, 12000),
        item("Jgheaburi și burlane", "Sistem pluvial nou, discret", 160, "m", 52, 8320),
        item("Demontarea balustradei metalice moderne", "Și a elementelor metalice de acoperiș: parazăpezi, scări de acces, șorțuri", 1, "lot", 12000, 12000),
    ]),
    ("E", "Fațadă", 11_076_565, 391_200, [
        item("Curățarea fațadei", "Metode blânde", 1100, "m²", 14, 15400),
        item("Îndepărtarea tencuielilor și vopselelor incompatibile", "Include straturile din 2008–2010 și graffiti", 1100, "m²", 20, 22000),
        item("Restaurarea tencuielilor istorice", "Mortar de var", 700, "m²", 80, 56000),
        item("Refacerea zonelor lipsă", "Completări doar după stratigrafie și fotografii istorice", 250, "m²", 110, 27500),
        item("Portal de piatră", "Coloane, capiteluri, arc, ocul rotund, trepte", 1, "lot", 55000, 55000),
        item("Console și ancadramente ale ferestrelor arcuite", "Număr estimat; reconstrucția pieselor lipsă după fotografii istorice", 150, "buc", 450, 67500),
        item("Cornișe", "Cornișă cu console dese: restaurare după profil", 150, "m", 290, 43500),
        item("Arcada cu două coloane doric", "Conservare și curățare a pietrei", 1, "lot", 14000, 14000),
        item("Soclu din piatră brută", "Restaurarea rosturilor și completări", 300, "m²", 70, 21000),
        item("Panouri decorative perforate din soclu", "Restaurare și completarea celor lipsă, după modelul păstrat", 60, "buc", 450, 27000),
        item("Tratamente pentru piatră", "Consolidare și hidrofugare minerală compatibilă", 500, "m²", 45, 22500),
        item("Zugrăveli minerale", "Var/silicat; culoarea se stabilește prin stratigrafie", 1100, "m²", 14, 15400),
        item("Protecție finală", "Strat hidrofug, permeabil la vapori", 1100, "m²", 4, 4400),
    ]),
    ("F", "Ferestre și uși", 2_327_438, 82_200, [
        item("Restaurarea ferestrelor existente", "Restaurarea este preferată înlocuirii", 8, "buc", 1500, 12000),
        item("Reproducerea ferestrelor arcuite dispărute", "După fotografii istorice; goluri acoperite cu panouri albe", 20, "buc", 1900, 38000),
        item("Ușa portalului", "Ușă dublă de lemn cu arc; restaurare sau reproducere", 1, "buc", 12000, 12000),
        item("Uși secundare", "Decapare, reparații, feronerie, vopsire", 6, "buc", 1700, 10200),
        item("Feronerie și grilaje", "Restaurarea feroneriei originale", 1, "lot", 10000, 10000),
    ]),
    ("G", "Interior", 8_069_583, 285_000, [
        item("Tencuieli interioare", "Var, refăcute sau reparate; cantitate ipotetică", 2600, "m²", 40, 104000),
        item("Pardoseli", "Parchet/piatră; restaurare unde se păstrează", 1000, "m²", 105, 105000),
        item("Tavane", "Reparații și finisaj de var", 1000, "m²", 60, 60000),
        item("Scări interioare și balustrade", "Dacă există; necesită cercetare", 1, "lot", 16000, 16000),
    ]),
    ("H", "Instalații moderne", 16_779_071, 592_600, [
        item("Electricitate", "Cabluri, tablouri, prize; trasee discrete", 1300, "m²", 80, 104000),
        item("Iluminat interior", "Corpuri LED reversibile", 1, "lot", 35000, 35000),
        item("Iluminat arhitectural exterior", "Fațadă, portal, zid de piatră", 1, "lot", 40000, 40000),
        item("Apă și canalizare", "Rețele noi, grupuri sanitare", 1300, "m²", 32, 41600),
        item("Încălzire", "Sistem hidronic + pompă de căldură", 1300, "m²", 90, 117000),
        item("Ventilație", "Ventilație mecanică cu recuperare, trasee prin goluri existente", 1300, "m²", 60, 78000),
        item("Climatizare", "Control microclimat; fără unități pe fațade", 1300, "m²", 55, 71500),
        item("Securitate", "CCTV, alarmă, control acces", 1, "lot", 36000, 36000),
        item("Protecție antiincendiu", "Detecție, alarmă, stingere, evacuare", 1300, "m²", 45, 58500),
        item("Internet și rețea structurată", "Cablare structurată, Wi-Fi", 1, "lot", 11000, 11000),
    ]),
    ("I", "Accesibilitate", 3_029_633, 107_000, [
        item("Rampă și acces pentru mobilitate redusă", "Fără modificarea portalului de piatră; intrare secundară sau dinspre curte", 1, "lot", 24000, 24000),
        item("Platformă/lift", "Pentru subsol, parter și, dacă e cazul, etaj", 1, "lot", 48000, 48000),
        item("Semnalizare și pavaj tactil", "", 1, "lot", 8000, 8000),
        item("Toalete accesibile", "Grupuri sanitare adaptate, în spații fără decor protejat", 3, "buc", 9000, 27000),
    ]),
    ("J", "Curte și grădină", 6_038_030, 213_250, [
        item("Restaurarea pavajului", "Suprafața curții este ipoteză", 650, "m²", 85, 55250),
        item("Drenaj", "De suprafață și rigole, protecția soclului", 650, "m²", 30, 19500),
        item("Iluminat de alei", "Corpuri LED discrete", 1, "lot", 16000, 16000),
        item("Vegetație și spațiu verde", "Copacii existenți se păstrează", 1, "lot", 22000, 22000),
        item("Mobilier urban", "Bănci, coșuri, suporturi pentru biciclete", 1, "lot", 18000, 18000),
        item("Zidul de piatră", "Restaurare zidărie, coronament, rosturi", 110, "m", 350, 38500),
        item("Gard forjat și poarta", "Dacă se păstrează", 1, "lot", 24000, 24000),
        item("Indicatoare și panouri informative", "Panou istoric, hartă, QR către Temeliile Arhivate", 1, "lot", 8000, 8000),
        item("Spațiu pentru vizitatori", "Zonă de așteptare și informare", 1, "lot", 12000, 12000),
    ]),
    ("K", "Digitalizare – Temeliile Arhivate", 3_121_836, 129_000, [
        item("Scanare 3D (înainte/în timpul/după)", "3 campanii", 1, "lot", 14000, 14000),
        item("Fotogrammetrie ornamente și fațade", "Bază de date pe elemente", 1, "lot", 10000, 10000),
        item("Model digital HBIM", "Model de informații pentru clădire istorică, cu stratul de restaurare", 1, "lot", 28000, 28000),
        item("Fotografiere profesională", "Documentare foto pe etape", 1, "lot", 7000, 7000),
        item("Arhivă digitală", "Stocare și metadate 10 ani", 1, "lot", 6000, 6000),
        item("Reconstrucție 3D", "Modele 3D ale elementelor decorative", 1, "lot", 15000, 15000),
        item("Vizualizare înainte/după", "Comparații interactive pornind de la fotografiile istorice", 1, "lot", 7000, 7000),
        item("Reconstrucție virtuală a aspectului istoric", "Bazată pe fotografii istorice și arhive", 1, "lot", 18000, 18000),
        item("QR code pentru vizitatori", "Conținut multilingv", 1, "lot", 1500, 1500),
        item("Integrare în harta Temeliile Arhivate", "Fișa monumentului în harta interactivă", 1, "lot", 6500, 6500),
        item("Pagina dedicată monumentului", "Istorie, lucrări, buget, transparență", 1, "lot", 8000, 8000),
        item("Panou digital pentru transparență financiară", "Dashboard public: sume strânse, cheltuite, progres", 1, "lot", 8000, 8000),
    ]),
    ("L", "Management", 6_485_675, 268_000, [
        item("Project manager", "Normă întreagă, 30 de luni", 30, "lună", 2300, 69000),
        item("Arhitect (supraveghere de autor)", "Vizite de șantier și consultanță", 1, "lot", 28000, 28000),
        item("Inginer structurist", "Supravegherea consolidărilor", 1, "lot", 14000, 14000),
        item("Specialist restaurator (coordonare)", "Restaurarea piatrei și a elementelor decorative", 1, "lot", 36000, 36000),
        item("Diriginte de șantier", "Reper: ≈1,1% din lucrări la Avocatul Poporului", 1, "lot", 38000, 38000),
        item("Responsabil financiar", "Normă parțială, 30 de luni", 30, "lună", 900, 27000),
        item("Juridic", "Contracte, acorduri cu Ministerul Culturii, avize", 1, "lot", 14000, 14000),
        item("Contabilitate și audit extern", "Raportare către finanțatori, audit anual", 1, "lot", 18000, 18000),
        item("Marketing și comunicare", "Campanie de crowdfunding, lansare, evenimente", 1, "lot", 24000, 24000),
    ]),
]

# The reserve is not a donation target; the app marks it "blocked" (released only by a
# committee decision). It has its own key because L is Management in this report.
RESERVE = ("R", "Rezervă financiară (18%)", 15_199_708)
RESERVE_KEY = RESERVE[0]
DOCS_REQUIRED = {RESERVE_KEY: "decizii comitet"}

TARGET = mdl(99_642_529)
PRE_CONSTRUCTION_CASH = mdl(14_583_202)  # stages 1–4 plus related management/digitalization

SCENARIOS = [
    {"key": "minimal", "label": "Conservare de urgență", "recommended": False, "amount": mdl(20_149_801),
     "description": "Expertiză, releveu, scanare, studii; securizare, schele, protecții; acoperiș provizoriu și învelitoare, coșuri, jgheaburi; fisuri, grinzi și tiranți; securitate și parțial PSI; rezervă 18%, TVA. Doar oprește degradarea."},
    {"key": "complete", "label": "Restaurare completă", "recommended": True, "amount": mdl(99_642_529),
     "description": "Deviz A–L, integral. Varianta de bază recomandată."},
    {"key": "revitalization", "label": "Restaurare + revitalizare", "recommended": False, "amount": mdl(112_071_386),
     "description": "Scenariul complet + expoziție permanentă de patrimoniu, sală de conferințe, cafenea în curte, magazin, laborator de restaurare, spații instituționale (Anexa M)."},
]

ADJUSTMENTS = [
    {"key": "overhead", "label": "Regie, organizare de șantier și profit antreprenor", "percent": 17, "amount": mdl(8_443_123)},
    {"key": "reserve", "label": "Rezervă financiară", "percent": 18, "amount": mdl(12_666_423)},
    {"key": "vat", "label": "TVA", "percent": 20, "amount": mdl(16_607_088)},
]

# Section 7. Only the Romanian government grant is an announced figure; the rest is assumed.
FUNDING_SOURCES = [
    {"name": "Grant nerambursabil al Guvernului României", "type": "foreign_gov", "planned_amount": mdl(45_600_000),
     "status": "committed",
     "conditions": "Sumă anunțată: 11,8 mil. RON ≈ 45,6 mil. MDL, aproape 50% din bugetul lucrărilor. Se presupune că se aplică acestui buget; domeniul lucrărilor din proiectul de stat poate diferi."},
    {"name": "Stat (Ministerul Culturii, Fondul Național al Culturii, buget de stat)", "type": "public", "planned_amount": mdl(32_425_517),
     "conditions": "Clădire publică; Ministerul Culturii este gestionar și beneficiarul grantului României."},
    {"name": "Programe UE și cooperare internațională (Interreg, Europa Creativă, UE/PNUD)", "type": "eu", "planned_amount": mdl(4_323_402), "conditions": ""},
    {"name": "Granturi (fundații, ambasade, programe de patrimoniu)", "type": "grants", "planned_amount": mdl(2_702_126), "conditions": ""},
    {"name": "Primăria municipiului Chișinău", "type": "municipality", "planned_amount": mdl(1_621_276), "conditions": ""},
    {"name": "Sponsori corporativi", "type": "sponsors", "planned_amount": mdl(4_323_402),
     "conditions": "Deductibili până la 5% din venitul impozabil doar prin autoritate publică sau organizație necomercială."},
    {"name": "Investiție privată / partener strategic", "type": "owner", "planned_amount": mdl(1_080_851),
     "conditions": "Concesiune cafenea, mecenat."},
    {"name": "Crowdfunding Temeliile Arhivate", "type": "crowdfunding", "planned_amount": mdl(2_161_701),
     "conditions": "Ținta ambițioasă (≈5.400 donatori la o donație medie de 400 MDL). Se poate colecta doar prin Ministerul Culturii sau o organizație necomercială parteneră."},
    {"name": "Donații private", "type": "donors", "planned_amount": mdl(1_080_851), "conditions": ""},
    {"name": "Contribuții în natură (materiale și servicii)", "type": "in_kind", "planned_amount": mdl(4_323_402), "conditions": ""},
]

DONATION_TIERS = [
    {"amount": mdl(50), "equivalent": "contribuție la restaurarea fațadei"},
    {"amount": mdl(100), "equivalent": "≈ 0,8% dintr-un element ornamental restaurat"},
    {"amount": mdl(250), "equivalent": "≈ 2% dintr-un element ornamental restaurat"},
    {"amount": mdl(500), "equivalent": "≈ 0,07 m² de acoperiș restaurat"},
    {"amount": mdl(1_000), "equivalent": "≈ 2,4% dintr-o fereastră istorică restaurată"},
    {"amount": mdl(5_000), "equivalent": "≈ 11,8% dintr-o fereastră istorică, plus numele în lista publică a donatorilor"},
    {"amount": mdl(10_000), "equivalent": "≈ 2,9% din restaurarea ușii portalului, plus menționare publică"},
]

# order, name, start month, end month, budget MDL, activities
PHASES = [
    (1, "Cercetare și expertiză", 1, 4, 2_080_014, "Expertiză, releveu, scanare, studii"),
    (2, "Proiectare", 4, 10, 2_734_632, "Proiecte și deviz, coordonate cu proiectul de execuție al Ministerului"),
    (3, "Autorizare", 9, 12, 290_403, "Avize CNMI, autorizație"),
    (4, "Stabilizare", 12, 14, 4_994_647, "Securizare, schele, protecții"),
    (5, "Consolidare și acoperiș", 13, 20, 17_415_293, "Structură, acoperiș, coșuri"),
    (6, "Restaurarea exteriorului", 19, 26, 13_404_003, "Portal, fațade, console, soclu, tâmplărie"),
    (7, "Restaurarea interiorului", 22, 28, 8_069_583, "Tencuieli, pardoseli, tavane, scări"),
    (8, "Instalații și accesibilitate", 21, 28, 19_808_704, "Instalații, rampă, platformă"),
    (9, "Amenajarea curții", 27, 29, 6_038_030, "Pavaj, zid de piatră, gard, iluminat"),
    (10, "Digitalizare", 1, 30, 3_121_836, "Scanări, HBIM, hartă, AR/VR, arhivă"),
    (11, "Recepția lucrărilor", 29, 30, 0, "Recepție la terminare, corecții (din management)"),
    (12, "Deschiderea clădirii", 30, 30, 0, "Lansare publică (marketing din management)"),
]

# name, probability %, impact EUR (net), mitigation, reserve EUR
RISKS = [
    ("Degradări structurale ascunse (lucrări din 2008–2010 nefinalizate; planșee refăcute după al Doilea Război Mondial)", 60, 220_000, "Expertiză și sondaje înainte de proiect; consolidare etapizată", 132_000),
    ("Infiltrații și umezeală (soclu de piatră, acoperiș modificat, goluri deschise)", 60, 90_000, "Acoperiș provizoriu imediat; drenaj; monitorizare", 54_000),
    ("Piatra portalului și a soclului mai degradată decât se vede (săruri, fisuri, desprinderi)", 50, 100_000, "Studii de materiale; restaurator de piatră pe șantier", 50_000),
    ("Elemente decorative lipsă care necesită reconstrucție (console, coșuri, ancadramente)", 55, 80_000, "Documentare după fotografii istorice; mulaje; aprobare CNMI", 44_000),
    ("Descoperiri arheologice (subsol, curte; clădirea are subsol istoric)", 30, 50_000, "Supraveghere arheologică; buget dedicat", 15_000),
    ("Creșterea prețurilor materialelor și manoperei", 55, 140_000, "Clauze de ajustare; achiziții anticipate", 77_000),
    ("Curs valutar (grantul României este în RON)", 40, 70_000, "Contracte în MDL unde se poate; achiziții etapizate", 28_000),
    ("Lucrări suplimentare impuse la avizare (CNMI, PSI, seismic)", 45, 80_000, "Consultări timpurii cu CNMI și AIRM", 36_000),
    ("Întârzieri (autorizare, achiziții publice, șantier)", 55, 100_000, "Calendar cu marjă; pregătirea documentației de achiziție", 55_000),
    ("Lipsa specialiștilor în piatră, stucatură și lemn", 40, 60_000, "Consultanță externă punctuală; pre-calificare; import din România", 24_000),
    ("Finanțare insuficientă sau decalaj de cash-flow", 45, 80_000, "Nu se începe șantierul fără angajamente pentru ≥50%; credit-punte", 36_000),
    ("Suprapunere cu proiectul de stat în curs (proiect de execuție, grant România): reproiectare, abordări diferite", 50, 80_000, "Coordonare cu Ministerul Culturii; raportul se aliniază la proiectul de execuție când este publicat", 40_000),
    ("Funcție neclară (sediu al Ministerului Culturii vs. instituții de patrimoniu vs. centru public)", 40, 60_000, "Acord scris privind funcția; proiectarea unor spații flexibile", 24_000),
    ("Statut juridic și gestiune (stat; gestionar Ministerul Culturii; fostă utilizare de Institutul Patrimoniului Cultural)", 20, 60_000, "Acord scris privind beneficiarul, administratorul și platforma; extras cadastral", 12_000),
    ("Vandalism sau incendiu în perioada de așteptare (graffiti vizibil pe ușă)", 30, 90_000, "Securizare imediată, pază, asigurare", 27_000),
]

SOURCES = [
    ("S1", "Ministerul Culturii – comunicat: Conacul urban al familiei Donici (03.10.2024)", "https://www.mc.gov.md/ro/content/ministrul-culturii-sergiu-prodan-conacul-urban-al-familiei-donici-are-toate-sansele-sa"),
    ("S2", "Moldova 1 – România oferă 45 de milioane de lei pentru restaurare (03.10.2024)", "https://moldova1.md/p/36531/romania-ofera-45-de-milioane-de-lei-pentru-restaurarea-conacului-urban-al-familiei-donici"),
    ("S3", "Telegraph.md – Conacul urban Ianușevschi: 2,1 mil. lei pentru proiectare (12.05.2026)", "https://telegraph.md/conacul-urban-ianusevschi-din-chisinau-va-fi-restaurat-din-fondurile-oferite-de-romania-pentru-proiectare-sunt-alocate-21-milioane-de-lei/"),
    ("S4", "Diez – Ministerul Culturii a lansat tenderul (14.05.2026)", "https://diez.md/2026/05/14/conacului-urban-ianisevschi-din-chisinau-urmeaza-sa-fie-restaurat-ministerul-culturii-a-lansat-tenderul/"),
    ("S5", "Moldovenii.md – Conacul urban al familiei Donici", "https://www.moldovenii.md/en/news/view/section/59/id/20268"),
    ("S6", "Miron M., Miron V. – Strada 31 August 1989 (IBN IDSI)", "https://ibn.idsi.md/sites/default/files/imag_file/Chisinau.%20Cultura%20promovarii%20imaginii_compressed-552-579.pdf"),
    ("S7", "Chișinău Vizitează – Casa Casso", "https://visit.chisinau.md/en/obiective_turistice/casa-casso/"),
    ("S8", "Primăria Chișinău – Monumente istorice de categorie națională (poz. 206)", "https://cultura.chisinau.md/wp-content/uploads/2024/05/Monumente-istorice-de-categorie-nationala.pdf"),
    ("S9", "Realitatea.md – pază 24/7 pentru clădirea din Bănulescu-Bodoni 35 (05.01.2026)", "https://realitatea.md/se-cauta-paza-24-7-pentru-o-cladire-veche-din-centrul-capitalei-statul-va-cheltui-in-acest-an-720-000-de-lei/"),
    ("S10", "BNM – curs oficial (24.09.2026: 20,1669 MDL/EUR)", "https://bnm.md/print/node/15706"),
    ("S11", "Avocatul Poporului – grafic de execuție", "https://storage.mtender.gov.md/get/f2309160-121e-42bd-8b6e-9ea119585652-1743410444495"),
    ("S12", "PRO EX 2005 SRL – declarație lucrări", "https://storage.mtender.gov.md/get/09c43e1b-2c0c-40db-a293-038bf32ea313-1780565214406"),
    ("S12b", "Deviz cu preț var în pastă (2022)", "https://storage.mtender.gov.md/get/715ec4f9-d695-46fc-aa9c-28cbbc3ceb3a-1653710447852"),
    ("S13", "Decizii CNMI, ședința 9 din 03.06.2022", "https://mc.gov.md/sites/default/files/decizii_-_sedinta_cnmi_09_din_03.06.2022.pdf"),
    ("S13b", "Fondul Național al Culturii – monumente (aprilie 2025)", "https://gov.md/ro/comunicate-de-presa/guvernul-sporeste-protectia-monumentelor-lucrarile-de-restaurare-monumentelor"),
    ("S14", "Moldova aderă la Creative Europe (ianuarie 2026)", "https://culture.ec.europa.eu/node/3845"),
    ("S14b", "IPN – Creative Europe, proiecte de cooperare (apelul din 2016)", "https://ipn.md/en/moldovan-cultural-operators-eligible-for-creative-europe-program-7967_1030017.html"),
    ("S15", "Interreg NEXT România–RM, buget 97,3 mil. EUR", "https://gov.md/ro/comunicate-de-presa/noi-perspective-de-finantare-europeana-moldova-poate-accesa-bugete-mai-mari"),
    ("S16", "Sponsorizare – deducere până la 5% (Cod fiscal art. 36)", "https://monitorul.fisc.md/questions/1-291376-intrebare-si-raspuns-analogic-se-regaseste-la-nr-291372.html"),
    ("S17", "Forbes România – Palatul Administrativ Craiova", "https://www.forbes.ro/?p=520548"),
    ("S18", "Economedia – Palatul Administrativ Cluj", "https://economedia.ro/?p=367891"),
    ("S19", "Primăria Călărași – Primăria Veche", "https://primariacalarasi.ro/storage/2026/07/Cladirea-istorica-a-Primariei-Vechi-din-Calarasi-intra-in-restaurare.pdf"),
    ("S20", "Baumit – fișă tehnică tencuială minerală", "https://www.maxbau.ro/cs-content/cs-docs/FT_EDELPUTZ-9830-.pdf"),
    ("S22", "PNUD/UE – patru obiective de patrimoniu (≈72.000 EUR fiecare)", "https://www.undp.org/ro/moldova/press-releases/uniunea-europeana-si-pnud-sustin-restaurarea-patru-obiective-din-patrimoniul-cultural-istoric-al-republicii-moldova"),
]

DISCLAIMER = (
    "Imobilul este proprietate publică și are deja un proiect de stat în curs: grant al Guvernului "
    "României (11,8 mil. RON ≈ 45,6 mil. MDL) și licitația Ministerului Culturii pentru proiectul de "
    "execuție. Nu există releveu, expertiză tehnică sau deviz public, iar suprafața (1.300 m²) este o "
    "ipoteză. Toate cifrele sunt estimări preliminare (±30%) și trebuie reconciliate cu proiectul de "
    "stat când va fi publicat. Colectarea de fonduri cere acord scris cu Ministerul Culturii."
)

FACTS = {
    "area_built_m2": 1300,
    "area_basis": "assumption",
    "yard_m2": 650,
    "protection": "Monument de arhitectură de importanță națională, poziția 206 (nr. 258) în lista monumentelor din Chișinău; înscris în Registrul monumentelor ocrotite de stat",
    "ownership": "Proprietate publică; Ministerul Culturii este gestionar",
    "cadastral_number": "",
    "current_condition": "„Șantier în conservare”, păzit 24/7. Acoperișul și planșeele au fost pierdute în al Doilea Război Mondial; reconstrucția din 2008 a fost oprită în 2010. Fațada are pierderi de culoare și pete, goluri acoperite cu panouri, ușa portalului închisă și acoperită de graffiti",
    "elements_to_conserve": [
        "Portalul de piatră (coloane, capiteluri, arc, oculus)", "Arcadele ferestrelor",
        "Cornișa cu console", "Soclul de piatră cu panouri perforate",
        "Arcada cu două coloane doric", "Zidul de piatră",
        "Tâmplăria istorică acolo unde se păstrează",
    ],
}
