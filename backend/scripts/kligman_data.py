"""Data for the Casa Kligman project, transcribed from
documents/Raport_financiar_Casa_Kligman.docx (report date 07.10.2026).

Same conventions as nazarov_data.py: unit prices are EUR in the report and are converted to
MDL bani with the report's planning rate, while the category budgets are the MDL figures
from the report's per-category summary (with overhead and VAT).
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
    ("A", "Cercetare și proiectare", 4_467_372, 184_600, [
        item("Expertiză tehnică", "Structură, zidărie, șarpantă; după seismele din 1977 și 1986 și lucrările neterminate din 2006", 1, "set", 20000, 20000),
        item("Expertiză biologică", "Mușchi, igrasie, biodeteriorare", 1, "lot", 4000, 4000),
        item("Releveu arhitectural", "Planuri, secțiuni, fațade la 1:50; include grădina de iarnă, anexele și galeria spre Casa Herța", 800, "m²", 7, 5600),
        item("Scanare 3D și fotogrammetrie", "Nor de puncte: portic, coloane, traforuri ogivale, pinacle, cărămidă aparentă", 1, "lot", 12000, 12000),
        item("Cercetare istorică și arhivistică", "Arhiva Muzeului Național de Artă, fotografii istorice, planuri", 1, "lot", 9000, 9000),
        item("Studiu stratigrafic și analiza materialelor", "Ce părți au fost tencuite și ce părți aveau cărămidă aparentă; culoare originală, mortare", 1, "lot", 12000, 12000),
        item("Studiu geotehnic", "Foraje, umiditate, fundații", 1, "lot", 6000, 6000),
        item("Proiect de restaurare", "Execuție + deviz; corelat cu studiul de fezabilitate franco-moldovenesc și cu CNMI", 1, "lot", 30000, 30000),
        item("Proiect de arhitectură", "Soluția de legătură cu Casa Herța (galeria postbelică), funcțiune, accesibilitate, curte", 1, "lot", 12000, 12000),
        item("Proiect de structură/rezistență", "Consolidare și antiseismic", 1, "lot", 20000, 20000),
        item("Proiect de instalații", "Electrice, termice, ventilare, PSI, securitate; condiții muzeale", 1, "lot", 20000, 20000),
        item("Documentație pentru autorizare și avize", "CNMI, urbanism, PSI, verificări", 1, "lot", 12000, 12000),
        item("Diriginte de proiect / coordonare proiectare", "Coordonarea proiectanților, verificarea documentației înainte de avizare", 1, "lot", 8000, 8000),
        item("Consultanță de specialitate", "Restaurator-expert, istoric de artă, specialist în cărămidă aparentă și tâmplărie ogivală, muzeograf", 1, "lot", 14000, 14000),
    ]),
    ("B", "Lucrări de urgență", 4_711_504, 166_400, [
        item("Securizarea șantierului și paza", "Pază 24/7; clădire neocupată", 24, "lună", 1200, 28800),
        item("Panou de șantier și împrejmuire", "Panou cu informare publică", 1, "lot", 6000, 6000),
        item("Schele (fațade și coronament)", "Închiriere + montaj 18–24 luni", 650, "m²", 24, 15600),
        item("Schele speciale pentru grădina de iarnă", "Acces la pinacle, finialuri și traforuri", 1, "lot", 12000, 12000),
        item("Protecție împotriva ploii", "Acoperire provizorie; probleme la acoperiș notate din anii 2000", 1, "lot", 20000, 20000),
        item("Îndepărtarea vegetației și mușchilor", "Pavaj și zidărie", 1, "lot", 5000, 5000),
        item("Drenaj temporar", "Rigole și evacuarea apei departe de fundație", 1, "lot", 7000, 7000),
        item("Consolidări provizorii", "Sprijiniri locale, tiranți provizorii", 1, "lot", 20000, 20000),
        item("Protejarea elementelor decorative", "Coloane, ancadramente, ușa sculptată, traforuri, pinacle", 1, "lot", 20000, 20000),
        item("Protejarea ferestrelor ogivale cu traforuri", "Panouri de protecție, sprijiniri ale traforurilor din lemn", 1, "lot", 12000, 12000),
        item("Evacuarea molozului și sortarea materialelor", "Țigla depozitată în curte se inventariază și se refolosește dacă e compatibilă", 1, "lot", 12000, 12000),
        item("Separarea șantierului de Casa Herța", "Protejarea galeriei de legătură; lucrări coordonate în etape", 1, "lot", 8000, 8000),
    ]),
    ("C", "Consolidare structurală", 8_771_779, 309_800, [
        item("Consolidarea fundațiilor", "Subzidiri locale, injecții, hidroizolație orizontală", 70, "m", 600, 42000),
        item("Consolidarea zidăriei", "Cărămidă și piatră; injecții cu mortar de var", 700, "m²", 85, 59500),
        item("Reparația fisurilor", "Cusături și injecții compatibile", 180, "m", 60, 10800),
        item("Pereți portanți (intervenții locale)", "Zone cu degradări, goluri vechi", 250, "m²", 100, 25000),
        item("Planșee", "Starea nu se vede din fotografii; se presupune refacere parțială", 500, "m²", 105, 52500),
        item("Grinzi, arce și buiandrugi", "Arcele ogivale ale grădinii de iarnă, buiandrugi", 1, "lot", 16000, 16000),
        item("Scări (consolidare)", "Scări interioare", 1, "lot", 8000, 8000),
        item("Galeria de legătură cu Casa Herța", "Consolidare sau decizie de păstrare, prin proiect și aviz CNMI", 1, "lot", 25000, 25000),
        item("Consolidări antiseismice", "Soluții minime, reversibile", 1, "lot", 45000, 45000),
        item("Injectări (mortar de var)", "Injecții în fisuri și goluri din zidărie", 1, "lot", 14000, 14000),
        item("Tiranți și elemente metalice", "Tiranți din inox la colțuri și la pavilion, dacă expertiza îi recomandă", 1, "lot", 12000, 12000),
    ]),
    ("D", "Acoperiș", 4_891_583, 172_760, [
        item("Șarpantă", "Restaurare/refacere; stare reală necunoscută", 700, "m²", 85, 59500),
        item("Tratament lemn", "Antifungic/ignifug, 2 straturi", 700, "m²", 9, 6300),
        item("Învelitoare", "Tablă fălțuită și țiglă ceramică, după model istoric", 700, "m²", 68, 47600),
        item("Hidroizolație, ventilare, termoizolație", "Membrane permeabile la vapori", 700, "m²", 32, 22400),
        item("Coșuri de cărămidă", "Reconstrucție/restaurare", 3, "buc", 4500, 13500),
        item("Lucarne și ferestre de pod", "Restaurare sau reconstrucție după relevee", 2, "buc", 4000, 8000),
        item("Finialuri și coronamente metalice", "Trei finialuri cu sferă pe grădina de iarnă", 3, "buc", 900, 2700),
        item("Jgheaburi și burlane", "Sistem pluvial nou, discret", 130, "m", 52, 6760),
        item("Demontarea elementelor improvizate", "Elemente metalice și acoperiri provizorii", 1, "lot", 6000, 6000),
    ]),
    ("E", "Fațadă", 7_196_653, 254_170, [
        item("Curățarea fațadei", "Biologică și de depuneri, metode blânde", 650, "m²", 14, 9100),
        item("Îndepărtarea tencuielilor și vopselelor incompatibile", "Tencuieli exfoliate pe anexe, posibile intervenții din 2006", 400, "m²", 20, 8000),
        item("Restaurarea tencuielilor istorice și a decorului", "Fațada neoclasică, mortar de var", 350, "m²", 80, 28000),
        item("Refacerea zonelor tencuite lipsă", "Completări doar după stratigrafie și fotografii istorice", 150, "m²", 110, 16500),
        item("Porticul", "Două coloane înalte, entablament și parapet arcuit", 1, "lot", 42000, 42000),
        item("Treptele și soclul porticului", "Piatră", 1, "lot", 9000, 9000),
        item("Ancadramente de fereastră", "Cu cornișe și frontoane mici; număr de verificat la releveu", 11, "buc", 420, 4620),
        item("Cornișe și frize", "Profil după fotografii", 80, "m", 250, 20000),
        item("Soclu de piatră", "Placaj brun, restaurare și completări", 60, "m²", 90, 5400),
        item("Pilaștri decorativi ai gardului lateral", "Cu capitel", 2, "buc", 3500, 7000),
        item("Grădina de iarnă neogotică – fațade", "Contraforți, frontoane, pinacle", 1, "lot", 52000, 52000),
        item("Rejuntuirea zidăriei de cărămidă aparentă", "Cărămidă compatibilă; mortar de var", 160, "m²", 120, 19200),
        item("Pinacle și finialuri ale pavilionului", "Restaurare sau reconstrucție după fotografii", 8, "buc", 1000, 8000),
        item("Tratamente pentru piatră și cărămidă", "Consolidare, hidrofugare minerală compatibilă", 350, "m²", 45, 15750),
        item("Zugrăveli minerale", "Var/silicat; culoarea se stabilește prin stratigrafie", 500, "m²", 14, 7000),
        item("Protecție finală", "Strat hidrofug, permeabil la vapori", 650, "m²", 4, 2600),
    ]),
    ("F", "Ferestre și uși", 3_508_145, 123_900, [
        item("Ferestre ogivale mari cu traforuri", "Restaurare/reproducere; pierderi de sticlă, lemn degradat", 5, "buc", 9000, 45000),
        item("Rozete și ferestre mici ogivale", "Rozete decorative din partea superioară a frontoanelor", 6, "buc", 2500, 15000),
        item("Ferestre dreptunghiulare ale corpului neoclasic", "Restaurarea este preferată înlocuirii", 12, "buc", 1500, 18000),
        item("Reproducerea ferestrelor lipsă", "Doar acolo unde lipsesc", 8, "buc", 1800, 14400),
        item("Ușa principală", "Ușă dublă de lemn, sculptată, cu panou superior; restaurare", 1, "buc", 14000, 14000),
        item("Uși secundare", "Decapare, reparații, feronerie, vopsire", 5, "buc", 1700, 8500),
        item("Feronerie și grilaje", "Conservarea feroneriei originale", 1, "lot", 9000, 9000),
    ]),
    ("G", "Interior", 5_096_579, 180_000, [
        item("Tencuieli interioare", "Var, refăcute sau reparate; cantitate ipotetică", 1700, "m²", 40, 68000),
        item("Pardoseli", "Parchet/piatră; restaurare unde se păstrează", 600, "m²", 105, 63000),
        item("Tavane", "Reparații și finisaj de var", 650, "m²", 60, 39000),
        item("Scări interioare și balustrade", "Dacă există; necesită cercetare", 1, "lot", 10000, 10000),
    ]),
    ("H", "Instalații moderne", 11_172_834, 394_600, [
        item("Electricitate", "Cabluri, tablouri, prize; trasee discrete", 800, "m²", 80, 64000),
        item("Iluminat interior", "Corpuri LED reversibile", 1, "lot", 24000, 24000),
        item("Iluminat arhitectural exterior", "Portic, fațadă, grădină de iarnă", 1, "lot", 26000, 26000),
        item("Apă și canalizare", "Rețele noi, grupuri sanitare", 800, "m²", 32, 25600),
        item("Încălzire", "Sistem hidronic + pompă de căldură", 800, "m²", 90, 72000),
        item("Ventilație", "Ventilație mecanică cu recuperare", 800, "m²", 60, 48000),
        item("Climatizare muzeală", "Control microclimat pentru expunerea de artă; fără unități pe fațade", 800, "m²", 70, 56000),
        item("Securitate muzeală", "CCTV, alarmă, control acces", 1, "lot", 34000, 34000),
        item("Protecție antiincendiu", "Detecție, alarmă, stingere, evacuare", 800, "m²", 45, 36000),
        item("Internet și rețea structurată", "Cablare structurată, Wi-Fi", 1, "lot", 9000, 9000),
    ]),
    ("I", "Accesibilitate", 2_265_146, 80_000, [
        item("Rampă și acces pentru mobilitate redusă", "Fără modificarea treptelor și coloanelor porticului", 1, "lot", 20000, 20000),
        item("Platformă/lift", "Pentru denivelări și legătura cu Casa Herța", 1, "lot", 36000, 36000),
        item("Semnalizare și pavaj tactil", "", 1, "lot", 6000, 6000),
        item("Toalete accesibile", "Grupuri sanitare adaptate, în spații fără decor protejat", 2, "buc", 9000, 18000),
    ]),
    ("J", "Curte și grădină", 3_086_262, 109_000, [
        item("Restaurarea pavajului curții", "Suprafața curții este ipoteză", 400, "m²", 85, 34000),
        item("Drenaj", "De suprafață și rigole, protecția soclului", 400, "m²", 30, 12000),
        item("Iluminat de alei", "Corpuri LED discrete", 1, "lot", 12000, 12000),
        item("Vegetație și spațiu verde", "Copacii existenți se păstrează", 1, "lot", 12000, 12000),
        item("Mobilier urban", "Bănci, coșuri, suporturi pentru biciclete", 1, "lot", 10000, 10000),
        item("Gard metalic forjat", "Restaurare", 40, "m", 300, 12000),
        item("Indicatoare și panouri informative", "Panou istoric, hartă, QR către Temeliile Arhivate", 1, "lot", 8000, 8000),
        item("Spațiu pentru vizitatori", "Zonă de așteptare și informare", 1, "lot", 9000, 9000),
    ]),
    ("K", "Digitalizare – Temeliile Arhivate", 2_686_231, 111_000, [
        item("Scanare 3D (înainte/în timpul/după)", "3 campanii", 1, "lot", 12000, 12000),
        item("Fotogrammetrie ornamente și fațade", "Bază de date pe elemente (coloane, traforuri, pinacle)", 1, "lot", 9000, 9000),
        item("Model digital HBIM", "Model de informații pentru clădire istorică, cu stratul de restaurare", 1, "lot", 22000, 22000),
        item("Fotografiere profesională", "Documentare foto pe etape", 1, "lot", 6000, 6000),
        item("Arhivă digitală", "Stocare și metadate 10 ani", 1, "lot", 5000, 5000),
        item("Reconstrucție 3D", "Elemente decorative și grădina de iarnă", 1, "lot", 12000, 12000),
        item("Vizualizare înainte/după", "Comparații interactive", 1, "lot", 7000, 7000),
        item("Reconstrucție virtuală a aspectului istoric", "Pe baza fotografiilor istorice și arhivelor, dacă se găsesc", 1, "lot", 14000, 14000),
        item("QR code pentru vizitatori", "Conținut multilingv", 1, "lot", 1500, 1500),
        item("Integrare în harta Temeliile Arhivate", "Fișa monumentului, legată de fișa Casei Herța", 1, "lot", 6500, 6500),
        item("Pagina dedicată monumentului", "Istorie, lucrări, buget, transparență", 1, "lot", 8000, 8000),
        item("Panou digital pentru transparență financiară", "Dashboard public: sume strânse, cheltuite, progres", 1, "lot", 8000, 8000),
    ]),
    ("L", "Management", 5_614_465, 232_000, [
        item("Project manager", "Normă întreagă, 30 de luni", 30, "lună", 2300, 69000),
        item("Arhitect (supraveghere de autor)", "Vizite de șantier și consultanță", 1, "lot", 20000, 20000),
        item("Inginer structurist", "Supravegherea consolidărilor", 1, "lot", 12000, 12000),
        item("Specialist restaurator (coordonare)", "Restaurarea pavilionului neogotic și a porticului", 1, "lot", 28000, 28000),
        item("Diriginte de șantier", "Reper: ≈1,1% din lucrări la Avocatul Poporului", 1, "lot", 26000, 26000),
        item("Responsabil financiar", "Normă parțială, 30 de luni", 30, "lună", 900, 27000),
        item("Juridic", "Contracte, acord cu Muzeul Național de Artă și Ministerul Culturii, coordonare cu partenerii francezi", 1, "lot", 12000, 12000),
        item("Contabilitate și audit extern", "Raportare către finanțatori, audit anual", 1, "lot", 16000, 16000),
        item("Marketing și comunicare", "Campanie de crowdfunding, lansare, evenimente", 1, "lot", 22000, 22000),
    ]),
]

# The reserve is not a donation target; the app marks it "blocked" (released only by a
# committee decision). It has its own key because L is Management in this report.
RESERVE = ("R", "Rezervă financiară (18%)", 11_424_339)
RESERVE_KEY = RESERVE[0]
DOCS_REQUIRED = {RESERVE_KEY: "decizii comitet"}

TARGET = mdl(74_892_892)
PRE_CONSTRUCTION_CASH = mdl(13_052_534)  # stages 1–4 plus related management/digitalization

SCENARIOS = [
    {"key": "minimal", "label": "Conservare de urgență", "recommended": False, "amount": mdl(17_962_923),
     "description": "Expertiză, releveu, scanare, studii; securizare, schele, acoperire provizorie, sprijiniri; acoperiș și șarpantă, fisuri, grinzi și tiranți; securitate și parțial PSI; rezervă 18%, TVA. Doar oprește degradarea."},
    {"key": "complete", "label": "Restaurare completă", "recommended": True, "amount": mdl(74_892_892),
     "description": "Deviz A–L, integral. Varianta de bază recomandată."},
    {"key": "revitalization", "label": "Restaurare + revitalizare", "recommended": False, "amount": mdl(84_866_047),
     "description": "Scenariul complet + expoziție de artă și patrimoniu, cafenea în grădina de iarnă, atelier de artă în curte, sală de evenimente, depozit/laborator, legătura cu Casa Herța (Anexa M)."},
]

ADJUSTMENTS = [
    {"key": "overhead", "label": "Regie, organizare de șantier și profit antreprenor", "percent": 17, "amount": mdl(6_138_948)},
    {"key": "reserve", "label": "Rezervă financiară", "percent": 18, "amount": mdl(9_520_283)},
    {"key": "vat", "label": "TVA", "percent": 20, "amount": mdl(12_482_149)},
]

# Section 7. Nothing is committed for this building yet; every source is a working assumption.
FUNDING_SOURCES = [
    {"name": "Stat (Ministerul Culturii, Fondul Național al Culturii, buget de stat)", "type": "public", "planned_amount": mdl(29_957_157),
     "conditions": "Clădire publică, administrată de Muzeul Național de Artă. Fondul Național al Culturii: procedură de verificat; beneficiarul real depinde de titular."},
    {"name": "Franța și UE (AFD, Expertise France/OPPIC, THRIVE, Interreg, Europa Creativă)", "type": "eu", "planned_amount": mdl(11_233_934),
     "conditions": "Nicio sumă angajată. Memorandum Franța–Moldova (24.08.2025); Herța are prioritate, Kligman urmează fără dată."},
    {"name": "Granturi (fundații, ambasade, programe de patrimoniu)", "type": "grants", "planned_amount": mdl(5_991_431),
     "conditions": "Nu am verificat programe actuale ale ambasadelor sau fundațiilor private."},
    {"name": "Primăria municipiului Chișinău", "type": "municipality", "planned_amount": mdl(3_744_645), "conditions": ""},
    {"name": "Sponsori corporativi", "type": "sponsors", "planned_amount": mdl(7_489_289),
     "conditions": "Deductibili până la 5% din venitul impozabil doar prin autoritate publică sau organizație necomercială."},
    {"name": "Investiție privată / partener strategic", "type": "owner", "planned_amount": mdl(2_995_716),
     "conditions": "Concesiune cafenea în grădina de iarnă, mecenat."},
    {"name": "Crowdfunding Temeliile Arhivate", "type": "crowdfunding", "planned_amount": mdl(5_991_431),
     "conditions": "Ținta ambițioasă (≈15.000 donatori la o donație medie de 400 MDL). Se poate colecta doar prin Ministerul Culturii sau o organizație necomercială parteneră."},
    {"name": "Donații private", "type": "donors", "planned_amount": mdl(2_995_716), "conditions": ""},
    {"name": "Contribuții în natură (materiale și servicii)", "type": "in_kind", "planned_amount": mdl(4_493_573), "conditions": ""},
]

DONATION_TIERS = [
    {"amount": mdl(50), "equivalent": "contribuție la restaurarea fațadei"},
    {"amount": mdl(100), "equivalent": "≈ 0,8% dintr-un element ornamental restaurat"},
    {"amount": mdl(250), "equivalent": "≈ 2% dintr-un element ornamental restaurat"},
    {"amount": mdl(500), "equivalent": "≈ 0,07 m² de acoperiș restaurat"},
    {"amount": mdl(1_000), "equivalent": "≈ 2,4% dintr-o fereastră istorică restaurată"},
    {"amount": mdl(5_000), "equivalent": "≈ 11,8% dintr-o fereastră istorică, plus numele în lista publică a donatorilor"},
    {"amount": mdl(10_000), "equivalent": "≈ 2,9% din restaurarea ușii principale, plus menționare publică"},
]

# order, name, start month, end month, budget MDL, activities
PHASES = [
    (1, "Cercetare și expertiză", 1, 4, 1_998_943, "Expertiză, releveu, scanare, studii"),
    (2, "Proiectare", 4, 10, 2_178_025, "Proiecte și deviz, corelate cu studiul de fezabilitate franco-moldovenesc și cu CNMI"),
    (3, "Autorizare", 9, 12, 290_403, "Avize CNMI, autorizație"),
    (4, "Stabilizare", 12, 14, 4_711_504, "Securizare, schele, protecții"),
    (5, "Consolidare și acoperiș", 13, 20, 13_663_362, "Structură, acoperiș, coșuri"),
    (6, "Restaurarea exteriorului", 19, 26, 10_704_798, "Portic, fațade, grădina de iarnă, ancadramente, soclu, tâmplărie"),
    (7, "Restaurarea interiorului", 22, 28, 5_096_579, "Tencuieli, pardoseli, tavane, scări"),
    (8, "Instalații și accesibilitate", 21, 28, 13_437_980, "Instalații, rampă, platformă"),
    (9, "Amenajarea curții", 27, 29, 3_086_262, "Pavaj, gard, iluminat"),
    (10, "Digitalizare", 1, 30, 2_686_231, "Scanări, HBIM, hartă, AR/VR, arhivă"),
    (11, "Recepția lucrărilor", 29, 30, 0, "Recepție la terminare, corecții (din management)"),
    (12, "Deschiderea clădirii", 30, 30, 0, "Lansare publică (marketing din management)"),
]

# name, probability %, impact EUR (net), mitigation, reserve EUR
RISKS = [
    ("Degradări structurale ascunse (seisme 1977 și 1986, lucrări din 2006 neterminate)", 55, 180_000, "Expertiză și sondaje înainte de proiect; consolidare etapizată", 99_000),
    ("Infiltrații și degradare prin acoperiș (probleme notate din anii 2000)", 65, 90_000, "Acoperire provizorie imediată; drenaj; monitorizare", 58_500),
    ("Cărămida aparentă a pavilionului și piatra porticului mai degradate decât se vede", 50, 80_000, "Studii de materiale; restaurator de zidărie pe șantier", 40_000),
    ("Elemente decorative lipsă care necesită reconstrucție (traforuri ogivale, pinacle, finialuri)", 55, 70_000, "Documentare după fotografii; mulaje; aprobare CNMI", 38_500),
    ("Intervenții din 2006 cu materiale nepotrivite", 35, 50_000, "Stratigrafie; îndepărtarea straturilor incompatibile", 17_500),
    ("Descoperiri arheologice (casa a fost construită pe locul unor clădiri mai vechi)", 25, 35_000, "Supraveghere arheologică; buget dedicat", 8_750),
    ("Creșterea prețurilor materialelor și manoperei", 55, 90_000, "Clauze de ajustare; achiziții anticipate", 49_500),
    ("Lucrări suplimentare impuse la avizare (proiectul anterior nu a fost aprobat de CNMI)", 50, 70_000, "Consultări timpurii cu CNMI și AIRM", 35_000),
    ("Întârzieri (autorizare, achiziții publice, șantier)", 55, 70_000, "Calendar cu marjă; pregătirea documentației de achiziție", 38_500),
    ("Lipsa specialiștilor în tâmplărie ogivală și cărămidă aparentă", 45, 50_000, "Consultanță externă punctuală; experți francezi implicați în evaluare", 22_500),
    ("Finanțare insuficientă sau decalaj de cash-flow (niciun finanțator angajat)", 50, 70_000, "Nu se începe șantierul fără angajamente pentru ≥50%; credit-punte", 35_000),
    ("Coordonare cu Casa Herța și proiectul franco-moldovenesc (faze, galeria, buget comun)", 55, 80_000, "Calendar comun; acord scris; raportul se aliniază la studiul de fezabilitate", 44_000),
    ("Funcție neclară (studiul de fezabilitate va recomanda funcția complexului)", 45, 50_000, "Spații flexibile; acord scris privind funcția", 22_500),
    ("Statut juridic și gestiune (administrat de Muzeul Național de Artă; proprietar exact neconfirmat)", 25, 40_000, "Extras cadastral; acord scris privind beneficiarul și platforma", 10_000),
    ("Vandalism sau incendiu în perioada de așteptare", 30, 50_000, "Securizare, pază, asigurare", 15_000),
]

SOURCES = [
    ("S1", "Centropa – Villa Kligman", "https://audiowalks.centropa.org/station/villa-kligman/"),
    ("S2", "Chișinău Vizitează – Casa Kligman", "https://visit.chisinau.md/en/?p=3378"),
    ("S3", "Muzeul Național de Artă al Moldovei – Sedii", "https://www.mnam.md/ro/offices"),
    ("S4", "Diez – La un pas de ruină", "https://diez.md/2022/11/13/foto-la-un-pas-de-ruina-cum-arata-doua-cladiri-incluse-in-registrul-monumentelor-de-istorie-si-cultura-a-municipiului-chisinau/"),
    ("S5", "TVR Moldova – Macron a anunțat suport francez pentru Kligman și Herța", "https://tvrmoldova.md/article/1c8436d13de0c826/emmanuel-macron-a-anuntat-suport-francez-pentru-reabiltarea-vilei-urbane-kligman-si-herta.html"),
    ("S5b", "G4Media – Macron anunță restaurarea a două clădiri istorice din Chișinău", "https://www.g4media.ro/emmanuel-macron-anunta-restaurarea-a-doua-cladiri-istorice-din-chisinau-una-a-fost-renovata-prost-in-2006-am-constatat-ca-tencuiala-dupa-trei-luni-de-zile-a-inceput-sa-c.html"),
    ("S5c", "Moldpres – Vilele Herța și Kligman vor putea fi restaurate cu sprijin francez și european", "https://www.moldpres.md/rom/cultura/vilele-herta-si-kligman-din-chisinau-vor-putea-fi-restaurate-cu-sprijin-francez-si-european"),
    ("S6", "Realitatea.md – Restaurarea conacelor Herța și Kligman: experți francezi", "https://realitatea.md/restaurarea-conacelor-herta-si-kligman-experti-francezi-implicati-in-proiect/"),
    ("S7", "Radio Moldova – Kligman și Herța: estimare 6,4–7 mil. EUR", "https://radiomoldova.md/p/59136"),
    ("S8", "Logos Press – experți francezi pentru studiile de fezabilitate Herța și Kligman", "https://logos-pres.md/en/news/french-experts-will-help-develop-feasibility-studies-for-the-herz-and-kligman-estates/"),
    ("S9", "Moldova 1 – Două simboluri ale Chișinăului, restaurate cu sprijin francez", "https://moldova1.md/p/80217/doua-simboluri-ale-chisinaului-restaurate-cu-sprijin-francez-specialistii-decid-cum-pot-fi-salvate-vilele-herta-si-kligman"),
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
    "Casa Kligman este monument național, administrat de Muzeul Național de Artă, și face parte dintr-un "
    "ansamblu cu Casa Herța; nicio finanțare nu este angajată. Nu există releveu, expertiză tehnică sau "
    "deviz public, iar suprafața (800 m²) este o ipoteză. Toate cifrele sunt estimări preliminare "
    "(±30%) și trebuie reconciliate cu studiul de fezabilitate franco-moldovenesc. Colectarea de fonduri "
    "cere acord scris cu Muzeul Național de Artă și cu Ministerul Culturii."
)

FACTS = {
    "area_built_m2": 800,
    "area_basis": "assumption",
    "yard_m2": 400,
    "protection": "Monument de importanță națională, înscris în Registrul monumentelor de istorie și cultură",
    "ownership": "Proprietate publică, administrată de Muzeul Național de Artă al Moldovei",
    "cadastral_number": "",
    "current_condition": "Stare avansată de degradare: coloane cu pete și decapări, cărămidă aparentă cu rosturi pierdute, ferestre ogivale deteriorate, tencuială exfoliată pe anexe, mușchi pe pavaj. Restaurarea începută în 2006 a rămas neterminată",
    "elements_to_conserve": [
        "Porticul cu două coloane și parapet arcuit", "Fațada neoclasică cu ancadramente și cornișă",
        "Ușa dublă sculptată", "Soclul de piatră", "Pilaștrii și gardul lateral",
        "Grădina de iarnă neogotică (cărămidă aparentă, pinacle, traforuri)",
        "Țigla și coșurile de cărămidă", "Tâmplăria istorică acolo unde se păstrează",
    ],
}
