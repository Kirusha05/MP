"""Data for the Casa cu locuințele profesorilor Gimnaziului nr. 1 project, transcribed from
documents/Raport_financiar_Casa_Profesorilor_Gimnaziul1.docx (report date 07.10.2026).

Same conventions as nazarov_data.py: unit prices are EUR in the report and converted to MDL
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
    ("A", "Cercetare și proiectare", 4_985_258, 206_000, [
        item("Expertiză tehnică", "Structură, zidărie de piatră, planșee, acoperiș prăbușit; starea reală nu este publică", 1, "set", 22000, 22000),
        item("Expertiză biologică", "Vegetație pe acoperiș și zidărie, biodeteriorare", 1, "lot", 5000, 5000),
        item("Releveu arhitectural", "Planuri, secțiuni, fațade la 1:50; include turnul de colț și arcadele", 1500, "m²", 7, 10500),
        item("Scanare 3D și fotogrammetrie", "Nor de puncte: turn, pinacle, ancadramente, zidărie de piatră", 1, "lot", 13000, 13000),
        item("Cercetare istorică și arhivistică", "Arhive MD/RO/RU: Gimnaziul nr. 1 de băieți, locuințele profesorilor, fotografii istorice", 1, "lot", 9000, 9000),
        item("Studiu stratigrafic și analiza materialelor", "Ce părți au fost tencuite și ce părți în piatră aparentă; mortare, piatră, culoare", 1, "lot", 12000, 12000),
        item("Studiu geotehnic", "Foraje, umiditate, fundații; clădirea are vecin la nr. 14", 1, "lot", 6500, 6500),
        item("Proiect de restaurare", "Execuție + deviz", 1, "lot", 32000, 32000),
        item("Proiect de arhitectură", "Funcțiune, accesibilitate, curte", 1, "lot", 16000, 16000),
        item("Proiect de structură/rezistență", "Consolidare, refacere zonă prăbușită, antiseismic", 1, "lot", 24000, 24000),
        item("Proiect de instalații", "Electrice, termice, ventilare, PSI, securitate", 1, "lot", 22000, 22000),
        item("Documentație pentru autorizare și avize", "CNMI, urbanism, PSI, verificări", 1, "lot", 12000, 12000),
        item("Diriginte de proiect / coordonare proiectare", "Coordonarea proiectanților, verificarea documentației înainte de avizare", 1, "lot", 8000, 8000),
        item("Consultanță de specialitate", "Restaurator-expert atestat, istoric de artă, specialist în zidărie de piatră", 1, "lot", 14000, 14000),
    ]),
    ("B", "Lucrări de urgență", 8_141_785, 287_550, [
        item("Securizarea șantierului și paza", "Pază 24/7; clădire neocupată cu goluri deschise", 24, "lună", 1400, 33600),
        item("Înlocuirea împrejmuirii provizorii acoperite cu graffiti", "Panou de șantier nou, cu informare publică, vizibil din ambele străzi", 1, "lot", 10800, 10800),
        item("Schele (fațade, coronament, acoperiș)", "Închiriere + montaj 18–24 luni", 1300, "m²", 24, 31200),
        item("Schele speciale pentru turnul de colț", "Acces la pinacle, panouri decorative și cupola mică", 1, "lot", 18900, 18900),
        item("Protecție împotriva ploii", "Acoperirea provizorie a secțiunii deschise; prioritate absolută", 1, "lot", 40500, 40500),
        item("Îndepărtarea vegetației de pe acoperiș și zidărie", "Controlată, cu tratament biocid compatibil cu piatra", 1, "lot", 12150, 12150),
        item("Drenaj temporar", "Rigole și evacuarea apei departe de fundație", 1, "lot", 10800, 10800),
        item("Consolidări provizorii", "Sprijiniri la zonele prăbușite și la colț: popi, tiranți provizorii, centuri", 1, "lot", 54000, 54000),
        item("Protejarea elementelor decorative", "Cutii de protecție pentru pinacle, panouri, ancadramente de piatră", 1, "lot", 24300, 24300),
        item("Evacuarea molozului și sortarea materialelor recuperabile", "Piatra și cărămida recuperabile se păstrează pentru completări", 1, "lot", 37800, 37800),
        item("Coordonarea cu operatorii de rețele aeriene", "Mutarea cablurilor de pe fațadă înainte de schele", 1, "lot", 13500, 13500),
    ]),
    ("C", "Consolidare structurală", 16_459_119, 581_300, [
        item("Consolidarea fundațiilor", "Subzidiri locale, injecții, hidroizolație orizontală", 144, "m", 600, 86400),
        item("Consolidarea zidăriei de piatră", "Zidărie aparentă cu rosturi pierdute; injecții cu mortar de var", 1280, "m²", 90, 115200),
        item("Reparația fisurilor", "Cusături și injecții compatibile", 352, "m", 60, 21120),
        item("Reconstrucția zidăriei prăbușite", "Zona acoperișului și a colțului; piatră recuperată; cantitate ipotetică", 192, "m²", 140, 26880),
        item("Pereți portanți (intervenții locale)", "Zone cu degradări, goluri vechi", 560, "m²", 100, 56000),
        item("Planșee", "Starea nu este vizibilă; se presupune refacere parțială", 960, "m²", 110, 105600),
        item("Grinzi, arce și buiandrugi", "Arcele ferestrelor cu ancadramente de piatră", 1, "lot", 24300, 24300),
        item("Scări (consolidare)", "Scări interioare", 1, "lot", 18900, 18900),
        item("Consolidări antiseismice", "Soluții minime, reversibile; doar dacă expertiza le recomandă", 1, "lot", 81000, 81000),
        item("Injectări (mortar de var)", "Injecții în fisuri și goluri din zidărie", 1, "lot", 24300, 24300),
        item("Tiranți și elemente metalice", "Tiranți din inox la colț și la turn, dacă expertiza îi recomandă", 1, "lot", 21600, 21600),
    ]),
    ("D", "Acoperiș", 7_126_263, 251_684, [
        item("Șarpantă", "Restaurare/refacere, inclusiv secțiunea prăbușită; se presupune refacere extinsă", 900, "m²", 110, 99000),
        item("Tratament lemn", "Antifungic/ignifug, 2 straturi", 900, "m²", 9, 8100),
        item("Învelitoare din țiglă ceramică roșie", "Model și culoare de stabilit prin sondaj și arhivă", 900, "m²", 70, 63000),
        item("Hidroizolație, ventilare, termoizolație", "Membrane permeabile la vapori", 900, "m²", 32, 28800),
        item("Cupolă mică și turnuleț", "Restaurare/reconstrucție după fotografii", 1, "lot", 22000, 22000),
        item("Coșuri", "Număr și poziție de stabilit la releveu", 2, "buc", 5000, 10000),
        item("Jgheaburi și burlane", "Sistem pluvial nou, discret", 192, "m", 52, 9984),
        item("Demontarea elementelor improvizate de pe acoperiș", "Prelate, vegetație, elemente metalice improvizate", 1, "lot", 10800, 10800),
    ]),
    ("E", "Fațadă", 11_664_370, 411_960, [
        item("Curățarea fațadei", "Biologică și de depuneri, metode blânde", 1300, "m²", 14, 18200),
        item("Îndepărtarea tencuielilor și vopselelor incompatibile", "Doar pe porțiunile tencuite", 560, "m²", 20, 11200),
        item("Rejuntuirea zidăriei de piatră aparentă", "Mortar de var compatibil", 720, "m²", 55, 39600),
        item("Completări de zidărie de piatră la fațadă", "Zonele cu piatră lipsă; piatră recuperată sau compatibilă", 144, "m²", 160, 23040),
        item("Restaurarea tencuielilor istorice păstrate", "Mortar de var", 480, "m²", 80, 38400),
        item("Refacerea zonelor tencuite lipsă", "Completări doar după stratigrafie și fotografii istorice", 320, "m²", 110, 35200),
        item("Turnul de colț", "Restaurare și consolidare a zidăriei și a coronamentului", 1, "lot", 38000, 38000),
        item("Pinacle", "Restaurare sau reconstrucție după fotografii", 6, "buc", 1100, 6600),
        item("Panouri decorative dreptunghiulare ale turnului", "Restaurare și completare", 6, "buc", 700, 4200),
        item("Porticul intrării principale", "Boltă cilindrică, două coloane doric cu bosaje „diamant”", 1, "lot", 34000, 34000),
        item("Panouri „diamant” sub ferestre", "Restaurare și completare", 48, "buc", 450, 21600),
        item("Denticule, orificii de aerisire și cornișe rectangulare", "Profil după fotografii și releveu", 1, "lot", 14000, 14000),
        item("Ancadramente de piatră ale ferestrelor arcuite", "Număr estimat din fotografii", 48, "buc", 380, 18240),
        item("Brâuri și cornișe", "Profil după fotografii", 144, "m", 250, 36000),
        item("Soclu de piatră", "Rosturi, completări, drenaj", 352, "m²", 70, 24640),
        item("Tratamente pentru piatră", "Consolidare și hidrofugare minerală compatibilă", 800, "m²", 45, 36000),
        item("Zugrăveli minerale", "Var/silicat, pe porțiunile tencuite", 560, "m²", 14, 7840),
        item("Protecție finală", "Strat hidrofug, permeabil la vapori", 1300, "m²", 4, 5200),
    ]),
    ("F", "Ferestre și uși", 3_312_776, 117_000, [
        item("Restaurarea ferestrelor existente", "Restaurarea este preferată înlocuirii; număr necunoscut", 10, "buc", 1500, 15000),
        item("Reproducerea ferestrelor arcuite dispărute", "Goluri deschise sau închise provizoriu", 38, "buc", 1800, 68400),
        item("Ușa principală", "Restaurare sau reproducere; poziția și modelul se stabilesc la releveu și arhivă", 1, "buc", 11000, 11000),
        item("Uși secundare", "Decapare, reparații, feronerie, vopsire", 8, "buc", 1700, 13600),
        item("Feronerie și grilaje", "Restaurarea feroneriei originale dacă se păstrează", 1, "lot", 9000, 9000),
    ]),
    ("G", "Interior", 9_445_660, 333_600, [
        item("Tencuieli interioare", "Var, refăcute sau reparate; cantitate ipotetică", 3200, "m²", 40, 128000),
        item("Pardoseli", "Parchet/piatră; restaurare unde se păstrează", 1120, "m²", 105, 117600),
        item("Tavane", "Reparații și finisaj de var", 1200, "m²", 60, 72000),
        item("Scări interioare și balustrade", "Dacă există; necesită cercetare", 1, "lot", 16000, 16000),
    ]),
    ("H", "Instalații moderne", 19_732_255, 696_900, [
        item("Electricitate", "Cabluri, tablouri, prize; trasee discrete", 1500, "m²", 80, 120000),
        item("Iluminat interior", "Corpuri LED reversibile", 1, "lot", 37800, 37800),
        item("Iluminat arhitectural exterior", "Fațadă, turn, pinacle", 1, "lot", 43200, 43200),
        item("Îngroparea/mutarea rețelelor aeriene de la fațadă", "Coordonare cu operatorii", 1, "lot", 20250, 20250),
        item("Apă și canalizare", "Rețele noi, grupuri sanitare", 1500, "m²", 32, 48000),
        item("Încălzire", "Sistem hidronic + pompă de căldură", 1500, "m²", 90, 135000),
        item("Ventilație", "Ventilație mecanică cu recuperare", 1500, "m²", 60, 90000),
        item("Climatizare", "Control microclimat; fără unități pe fațade", 1500, "m²", 55, 82500),
        item("Securitate", "CCTV, alarmă, control acces", 1, "lot", 40500, 40500),
        item("Protecție antiincendiu", "Detecție, alarmă, stingere, evacuare", 1500, "m²", 45, 67500),
        item("Internet și rețea structurată", "Cablare structurată, Wi-Fi", 1, "lot", 12150, 12150),
    ]),
    ("I", "Accesibilitate", 3_300_035, 116_550, [
        item("Rampă și acces pentru mobilitate redusă", "Fără modificarea ancadramentelor de piatră; intrare secundară sau dinspre curte", 1, "lot", 29700, 29700),
        item("Platformă/lift", "Pentru parter și etaj", 1, "lot", 59400, 59400),
        item("Semnalizare și pavaj tactil", "", 1, "lot", 9450, 9450),
        item("Toalete accesibile", "Grupuri sanitare adaptate, în spații fără decor protejat", 2, "buc", 9000, 18000),
    ]),
    ("J", "Curte și grădină", 4_574_180, 161_550, [
        item("Restaurarea pavajului", "Suprafața curții este ipoteză", 400, "m²", 85, 34000),
        item("Drenaj", "De suprafață și rigole, protecția soclului", 400, "m²", 30, 12000),
        item("Iluminat de alei", "Corpuri LED discrete", 1, "lot", 16200, 16200),
        item("Vegetație și spațiu verde", "Copacii existenți se păstrează", 1, "lot", 18900, 18900),
        item("Mobilier urban", "Bănci, coșuri, suporturi pentru biciclete", 1, "lot", 16200, 16200),
        item("Zid de piatră de împrejmuire", "Dacă există; completări locale", 64, "m", 350, 22400),
        item("Gard forjat și poartă", "Dacă se păstrează", 1, "lot", 18900, 18900),
        item("Indicatoare și panouri informative", "Panou istoric, hartă, QR către Temeliile Arhivate", 1, "lot", 10800, 10800),
        item("Spațiu pentru vizitatori", "Zonă de așteptare și informare", 1, "lot", 12150, 12150),
    ]),
    ("K", "Digitalizare – Temeliile Arhivate", 2_807_232, 116_000, [
        item("Scanare 3D (înainte/în timpul/după)", "3 campanii", 1, "lot", 13000, 13000),
        item("Fotogrammetrie ornamente și fațade", "Bază de date pe elemente (pinacle, ancadramente, panouri)", 1, "lot", 9000, 9000),
        item("Model digital HBIM", "Model de informații pentru clădire istorică, cu stratul de restaurare", 1, "lot", 24000, 24000),
        item("Fotografiere profesională", "Documentare foto pe etape", 1, "lot", 6000, 6000),
        item("Arhivă digitală", "Stocare și metadate 10 ani", 1, "lot", 5000, 5000),
        item("Reconstrucție 3D", "Modele 3D ale elementelor decorative și ale turnului", 1, "lot", 13000, 13000),
        item("Vizualizare înainte/după", "Comparații interactive pornind de la fotografiile furnizate", 1, "lot", 7000, 7000),
        item("Reconstrucție virtuală a aspectului istoric", "Bazată pe fotografii istorice și arhive, dacă se găsesc", 1, "lot", 15000, 15000),
        item("QR code pentru vizitatori", "Conținut multilingv", 1, "lot", 1500, 1500),
        item("Integrare în harta Temeliile Arhivate", "Fișa monumentului în harta interactivă", 1, "lot", 6500, 6500),
        item("Pagina dedicată monumentului", "Istorie, lucrări, buget, transparență", 1, "lot", 8000, 8000),
        item("Panou digital pentru transparență financiară", "Dashboard public: sume strânse, cheltuite, progres", 1, "lot", 8000, 8000),
    ]),
    ("L", "Management", 6_001_669, 248_000, [
        item("Project manager", "Normă întreagă, 30 de luni", 30, "lună", 2300, 69000),
        item("Arhitect (supraveghere de autor)", "Vizite de șantier și consultanță", 1, "lot", 24000, 24000),
        item("Inginer structurist", "Supravegherea consolidărilor, esențială pentru o ruină", 1, "lot", 16000, 16000),
        item("Specialist restaurator (coordonare)", "Restaurarea zidăriei de piatră și a elementelor decorative", 1, "lot", 30000, 30000),
        item("Diriginte de șantier", "Reper: ≈1,1% din lucrări la Avocatul Poporului", 1, "lot", 30000, 30000),
        item("Responsabil financiar", "Normă parțială, 30 de luni", 30, "lună", 900, 27000),
        item("Juridic", "Contracte, acorduri cu proprietarul/administratorul, avize", 1, "lot", 14000, 14000),
        item("Contabilitate și audit extern", "Raportare către finanțatori, audit anual", 1, "lot", 16000, 16000),
        item("Marketing și comunicare", "Campanie de crowdfunding, lansare, evenimente", 1, "lot", 22000, 22000),
    ]),
]

# The reserve is not a donation target; the app marks it "blocked" (released only by a
# committee decision). It has its own key because L is Management in this report.
RESERVE = ("R", "Rezervă financiară (18%)", 17_559_108)
RESERVE_KEY = RESERVE[0]
DOCS_REQUIRED = {RESERVE_KEY: "decizii comitet"}

TARGET = mdl(115_109_711)
PRE_CONSTRUCTION_CASH = mdl(17_237_863)  # stages 1–4 plus related management/digitalization

SCENARIOS = [
    {"key": "minimal", "label": "Conservare de urgență", "recommended": False, "amount": mdl(25_822_730),
     "description": "Expertiză, releveu, scanare, studii; securizare, schele, acoperire provizorie, sprijiniri; acoperiș și șarpantă, fisuri, grinzi și tiranți; securitate și parțial PSI; rezervă 18%, TVA. Doar oprește degradarea."},
    {"key": "complete", "label": "Restaurare completă", "recommended": True, "amount": mdl(115_109_711),
     "description": "Deviz A–L, integral. Varianta de bază recomandată."},
    {"key": "revitalization", "label": "Restaurare + revitalizare", "recommended": False, "amount": mdl(123_545_964),
     "description": "Scenariul complet + expoziție despre Gimnaziul nr. 1 și istoria orașului, sală multifuncțională, atelier educațional, cafenea mică, spații instituționale (Anexa M)."},
]

ADJUSTMENTS = [
    {"key": "overhead", "label": "Regie, organizare de șantier și profit antreprenor", "percent": 17, "amount": mdl(10_141_450)},
    {"key": "reserve", "label": "Rezervă financiară", "percent": 18, "amount": mdl(14_632_590)},
    {"key": "vat", "label": "TVA", "percent": 20, "amount": mdl(19_184_952)},
]

# Section 7. Nothing is committed; every source is a working assumption.
FUNDING_SOURCES = [
    {"name": "Stat (Ministerul Culturii, Fondul Național al Culturii, buget de stat)", "type": "public", "planned_amount": mdl(51_799_370),
     "conditions": "Monument național; proprietarul și administratorul nu sunt confirmați."},
    {"name": "Programe UE și cooperare internațională (Interreg, Europa Creativă, UE/PNUD)", "type": "eu", "planned_amount": mdl(13_813_165), "conditions": ""},
    {"name": "Granturi (fundații, ambasade, programe de patrimoniu)", "type": "grants", "planned_amount": mdl(9_208_777), "conditions": ""},
    {"name": "Primăria municipiului Chișinău", "type": "municipality", "planned_amount": mdl(9_208_777), "conditions": ""},
    {"name": "Sponsori corporativi", "type": "sponsors", "planned_amount": mdl(9_208_777),
     "conditions": "Deductibili până la 5% din venitul impozabil doar prin autoritate publică sau organizație necomercială."},
    {"name": "Investiție privată / partener strategic", "type": "owner", "planned_amount": mdl(6_906_583),
     "conditions": "Concesiune cafenea, mecenat."},
    {"name": "Crowdfunding Temeliile Arhivate", "type": "crowdfunding", "planned_amount": mdl(6_906_583),
     "conditions": "Ținta ambițioasă (≈17.300 donatori la o donație medie de 400 MDL). Se poate colecta doar prin Ministerul Culturii sau o organizație necomercială parteneră."},
    {"name": "Donații private", "type": "donors", "planned_amount": mdl(3_453_291), "conditions": ""},
    {"name": "Contribuții în natură (materiale și servicii)", "type": "in_kind", "planned_amount": mdl(4_604_388), "conditions": ""},
]

DONATION_TIERS = [
    {"amount": mdl(50), "equivalent": "contribuție la restaurarea fațadei"},
    {"amount": mdl(100), "equivalent": "≈ 0,8% dintr-un element ornamental restaurat"},
    {"amount": mdl(250), "equivalent": "≈ 2% dintr-un element ornamental restaurat"},
    {"amount": mdl(500), "equivalent": "≈ 0,06 m² de acoperiș restaurat"},
    {"amount": mdl(1_000), "equivalent": "≈ 2,4% dintr-o fereastră istorică restaurată"},
    {"amount": mdl(5_000), "equivalent": "≈ 11,8% dintr-o fereastră istorică, plus numele în lista publică a donatorilor"},
    {"amount": mdl(10_000), "equivalent": "≈ 2,9% din restaurarea ușii principale, plus menționare publică"},
]

# order, name, start month, end month, budget MDL, activities
PHASES = [
    (1, "Cercetare și expertiză", 1, 4, 2_226_426, "Expertiză, releveu, scanare, studii"),
    (2, "Proiectare", 4, 10, 2_468_429, "Proiecte și deviz; se verifică relația cu proiectul de execuție din 2015"),
    (3, "Autorizare", 9, 12, 290_403, "Avize CNMI, autorizație"),
    (4, "Stabilizare", 12, 14, 8_141_785, "Securizare, schele, protecții"),
    (5, "Consolidare și acoperiș", 13, 20, 23_585_382, "Structură, acoperiș, coșuri"),
    (6, "Restaurarea exteriorului", 19, 26, 14_977_147, "Zidărie de piatră, turn, ancadramente, soclu, tâmplărie"),
    (7, "Restaurarea interiorului", 22, 28, 9_445_660, "Tencuieli, pardoseli, tavane, scări"),
    (8, "Instalații și accesibilitate", 21, 28, 23_032_290, "Instalații, rampă, platformă"),
    (9, "Amenajarea curții", 27, 29, 4_574_180, "Pavaj, zid de piatră, gard, iluminat"),
    (10, "Digitalizare", 1, 30, 2_807_232, "Scanări, HBIM, hartă, AR/VR, arhivă"),
    (11, "Recepția lucrărilor", 29, 30, 0, "Recepție la terminare, corecții (din management)"),
    (12, "Deschiderea clădirii", 30, 30, 0, "Lansare publică (marketing din management)"),
]

# name, probability %, impact EUR (net), mitigation, reserve EUR
RISKS = [
    ("Degradări structurale ascunse (ruină parțială, acoperiș prăbușit, planșee necunoscute)", 70, 250_000, "Expertiză și sondaje înainte de proiect; consolidare etapizată", 175_000),
    ("Infiltrații și degradare accelerată prin acoperișul deschis până la începerea lucrărilor", 70, 110_000, "Acoperire provizorie imediată; drenaj; monitorizare", 77_000),
    ("Zidăria de piatră și rosturile mai degradate decât se vede (săruri, vegetație, desprinderi)", 50, 90_000, "Studii de materiale; restaurator de piatră pe șantier", 45_000),
    ("Elemente decorative lipsă care necesită reconstrucție (pinacle, panouri, ancadramente, cupolă)", 55, 70_000, "Documentare după fotografii; mulaje; aprobare CNMI", 38_500),
    ("Colaps parțial suplimentar înainte de începerea lucrărilor", 40, 120_000, "Sprijiniri de urgență imediat; monitorizare; asigurare", 48_000),
    ("Descoperiri arheologice (fundații, curte)", 25, 40_000, "Supraveghere arheologică; buget dedicat", 10_000),
    ("Creșterea prețurilor materialelor și manoperei", 55, 110_000, "Clauze de ajustare; achiziții anticipate", 60_500),
    ("Lucrări suplimentare impuse la avizare (CNMI, PSI, seismic)", 45, 70_000, "Consultări timpurii cu CNMI și AIRM", 31_500),
    ("Întârzieri (autorizare, achiziții publice, șantier)", 55, 80_000, "Calendar cu marjă; pregătirea documentației de achiziție", 44_000),
    ("Lipsa specialiștilor în zidărie de piatră și ornament de piatră", 40, 50_000, "Consultanță externă punctuală; pre-calificare; import din România", 20_000),
    ("Finanțare insuficientă sau decalaj de cash-flow", 45, 70_000, "Nu se începe șantierul fără angajamente pentru ≥50%; credit-punte", 31_500),
    ("Identificarea și statutul juridic (denumire diferită în lista oficială; proprietar/administrator neconfirmat)", 45, 60_000, "Extras cadastral și din registru; acord scris cu proprietarul/administratorul", 27_000),
    ("Suprapunere cu proiectul de execuție din 2015 dacă privește același imobil", 30, 50_000, "Verificarea dosarului CNMI din 2015; reconciliere", 15_000),
    ("Clădire alăturată (nr. 14) și fundații comune: lucrări care afectează vecinul", 35, 40_000, "Studiu geotehnic; monitorizare; acord cu vecinul", 14_000),
    ("Vandalism, graffiti sau incendiu în perioada de așteptare", 40, 60_000, "Securizare imediată, pază, împrejmuire nouă, asigurare", 24_000),
]

SOURCES = [
    ("S1", "Primăria Chișinău – Monumente istorice de categorie națională (poz. 203, nr. 279: „Edificiul pentru funcții social-politice”)", "https://cultura.chisinau.md/wp-content/uploads/2024/05/Monumente-istorice-de-categorie-nationala.pdf"),
    ("S2", "Ședința CNMI nr. 7 din 24.04.2015 – proiect de execuție nr. 3168 la Bănulescu-Bodoni 16", "https://old.mc.gov.md/sites/default/files/sedinta_cnmi_nr.7_din_24.04.2015.pdf"),
    ("S3", "Centrul Istoric al Chișinăului (monument.sit.md) – fișa Bănulescu-Bodoni 16, „Casa cu locuințele profesorilor gimnaziului nr.1 pentru băieți”", "http://www.monument.sit.md/mitropolit-gavriil-banulescu-bodoni/16/"),
    ("S4", "Chișinăul orașul meu – Gimnaziul de Băieți nr. 1 din Chișinău", "https://chisinauorasulmeu.com/2012/04/11/gimnaziul-de-baieti-nr-1-din-chisinau-2/"),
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
    "Imobilul este monument național, dar proprietarul, administratorul și funcția actuală nu sunt "
    "confirmate; un proiect de execuție a fost acceptat de CNMI în 2015, iar execuția lui nu este "
    "confirmată. Nu există releveu, expertiză tehnică sau deviz public, iar suprafața (1.500 m², "
    "interval 900–2.400 m²) este o ipoteză. Toate cifrele sunt estimări preliminare (±30%). "
    "Colectarea de fonduri cere acord scris cu proprietarul sau administratorul."
)

FACTS = {
    "area_built_m2": 1500,
    "area_basis": "assumption",
    "yard_m2": 250,
    "protection": "Monument de arhitectură și istorie de însemnătate națională, poz. 203 (nr. 279); parte din Nucleul Istoric Chișinău (nr. 308)",
    "ownership": "Neconfirmat; Muzeul Național de Istorie a Moldovei apare ca beneficiar al proiectului de execuție din 2015",
    "cadastral_number": "",
    "current_condition": "Ruină parțială: zidărie de piatră expusă cu rosturi și tencuieli pierdute, acoperiș cu o secțiune prăbușită sau deschisă și vegetație, împrejmuire acoperită cu graffiti, fire aeriene pe fațadă",
    "elements_to_conserve": [
        "Porticul cu coloane doric cu bosaje „diamant”", "Zidăria de piatră aparentă",
        "Turnul de colț cu pinacle și panouri decorative", "Ferestrele în arc cu ancadramente și panouri „diamant”",
        "Soclul/demisolul de piatră", "Cornișele cu denticule", "Acoperișurile piramidale și țigla",
        "Tâmplăria istorică acolo unde se păstrează",
    ],
}
