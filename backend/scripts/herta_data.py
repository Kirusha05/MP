"""Data for the Casa Herța project, transcribed from
documents/Raport_financiar_Casa_Herta.docx (report date 07.10.2026).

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
    ("A", "Cercetare și proiectare", 6_489_305, 268_150, [
        item("Expertiză tehnică", "Structură, zidărie, planșee, cupole; starea reală nu este documentată public", 1, "set", 16000, 16000),
        item("Releveu arhitectural", "Planuri, secțiuni, fațade 1:50", 1100, "m²", 6.5, 7150),
        item("Scanare 3D și fotogrammetrie pentru proiectare", "Nor de puncte, fațade ornamentale, cupole", 1, "lot", 14000, 14000),
        item("Cercetare istorică și arhivistică", "Arhive MD/RO/RU, fotografii și hărți istorice", 1, "lot", 9000, 9000),
        item("Studiu stratigrafic și analiza materialelor", "Mortare, vopsele, aurire, stucaturi, cărămidă/piatră", 1, "lot", 15000, 15000),
        item("Studiu geotehnic", "Foraje, umiditate, fundații", 1, "lot", 6000, 6000),
        item("Proiect de restaurare", "Execuție + deviz", 1, "lot", 75000, 75000),
        item("Proiect de arhitectură", "Funcțiune, accesibilitate, curte", 1, "lot", 28000, 28000),
        item("Proiect de structură/rezistență", "Consolidare și antiseismic", 1, "lot", 24000, 24000),
        item("Proiect de instalații", "Electrice, termice, ventilare, PSI, securitate", 1, "lot", 30000, 30000),
        item("Documentație pentru autorizare și avize", "CNMI, urbanism, PSI, verificări", 1, "lot", 14000, 14000),
        item("Diriginte de proiect / coordonare proiectare", "Coordonarea proiectanților, verificarea documentației înainte de avizare", 1, "lot", 12000, 12000),
        item("Consultanță de specialitate", "Restaurator-expert atestat, istoric de artă, recomandări de metodă", 1, "lot", 18000, 18000),
    ]),
    ("B", "Lucrări de urgență", 5_136_219, 181_400, [
        item("Securizarea șantierului și paza", "Gard, acces controlat, pază", 1, "lot", 22000, 22000),
        item("Schele (fațade și cupole)", "Închiriere + montaj 18–24 luni", 1100, "m²", 24, 26400),
        item("Închiderea golurilor și protecția tâmplăriei", "Panouri OSB/lemn pe ferestre și uși; protejarea geamurilor și a decorului de la goluri", 1, "lot", 12000, 12000),
        item("Protecție împotriva ploii (acoperire provizorie)", "Cupole și acoperiș", 1, "lot", 28000, 28000),
        item("Drenaj temporar", "Rigole și evacuarea apei de ploaie departe de soclu pe durata șantierului", 1, "lot", 9000, 9000),
        item("Consolidări provizorii", "Sprijiniri, tiranți provizorii", 1, "lot", 30000, 30000),
        item("Protejarea elementelor decorative", "Cutii de protecție pentru ornamente exterioare și interioare", 1, "lot", 32000, 32000),
        item("Evacuarea materialelor degradate și a intervențiilor incompatibile", "Moloz, materiale adăugate în 2005–2009", 1, "lot", 22000, 22000),
    ]),
    ("C", "Consolidare structurală", 13_943_391, 492_450, [
        item("Consolidarea fundațiilor", "Subzidiri locale, injecții, hidroizolație orizontală; lucrările din 2005–2009 sunt descrise ca nefinalizate", 140, "m", 600, 84000),
        item("Consolidarea zidăriei", "Zidărie de cărămidă; injecții cu mortar de var", 1050, "m²", 85, 89250),
        item("Reparația fisurilor", "Cusături și injecții compatibile", 320, "m", 60, 19200),
        item("Pereți portanți (intervenții locale)", "Zone cu degradări, goluri vechi", 480, "m²", 100, 48000),
        item("Planșee", "Planșee peste demisol/parter; stare necunoscută", 800, "m²", 105, 84000),
        item("Grinzi, arce și elemente structurale ale cupolelor", "Rezalite cu cupole și abside", 1, "lot", 30000, 30000),
        item("Scări (consolidare)", "Scări interioare și exterioare: consolidare treaptă cu treaptă", 1, "lot", 14000, 14000),
        item("Consolidări antiseismice", "Zonă seismică; soluții minime, reversibile", 1, "lot", 80000, 80000),
        item("Injectări (mortar de var)", "Injecții în fisuri și goluri din zidărie, cu mortar de var fluid", 1, "lot", 24000, 24000),
        item("Tiranți și elemente metalice", "Tiranți din inox la arce, cupole și colțuri, dacă expertiza le recomandă", 1, "lot", 20000, 20000),
    ]),
    ("D", "Acoperiș", 7_078_582, 250_000, [
        item("Șarpantă (restaurare/înlocuire parțială)", "Lemn de aceeași esență", 700, "m²", 90, 63000),
        item("Tratament lemn (antifungic/ignifug)", "Tratarea șarpantei și a lemnăriei, 2 straturi", 700, "m²", 9, 6300),
        item("Învelitoare compatibilă", "Țiglă/tablă după modelul istoric (de stabilit prin sondaj)", 700, "m²", 75, 52500),
        item("Hidroizolație, ventilare, termoizolație", "Membrane permeabile la vapori, acolo unde este permisă", 700, "m²", 32, 22400),
        item("Cupole: structură, învelitoare, lucarne", "Element definitoriu al clădirii", 1, "lot", 48000, 48000),
        item("Coșuri", "Refacerea coșurilor de fum din cărămidă și a coronamentelor", 1, "lot", 14000, 14000),
        item("Jgheaburi și burlane", "Sistem pluvial nou din tablă, discret, fără afectarea fațadei", 150, "m", 52, 7800),
        item("Elemente metalice (parapet forjat, grilaj din fontă)", "Restaurare, nu înlocuire", 1, "lot", 36000, 36000),
    ]),
    ("E", "Fațadă", 11_886_355, 419_800, [
        item("Curățarea fațadei", "Metode blânde", 850, "m²", 14, 11900),
        item("Îndepărtarea tencuielilor și vopselelor incompatibile", "Include intervențiile din 2007 criticate public", 850, "m²", 20, 17000),
        item("Restaurarea tencuielilor istorice (mortar de var)", "Consolidarea și completarea tencuielii istorice păstrate", 520, "m²", 80, 41600),
        item("Refacerea zonelor lipsă", "Completări de tencuială și decor, doar după stratigrafie și fotografii", 160, "m²", 110, 17600),
        item("Restaurarea ornamentelor (rocaile, cartușe, măști, basoreliefuri)", "Număr estimat; se stabilește la releveu", 220, "buc", 650, 143000),
        item("Cornișe (denticul și friză)", "Restaurare după profil", 160, "m", 290, 46400),
        item("Ancadramente", "Ferestre și uși", 28, "buc", 900, 25200),
        item("Pilaștri și coloane ionice", "Consolidare, completare și finisaj", 14, "buc", 1400, 19600),
        item("Elemente decorative mari (basorelief cu amorași, vaze, fronton)", "Conservare, consolidare, refaceri după model", 1, "lot", 45000, 45000),
        item("Soclu (zidărie aparentă din piatră)", "Curățare, completări de rosturi și piatră, tratament împotriva umezelii", 120, "m", 260, 31200),
        item("Tratamente pentru piatră (consolidare, hidrofugare compatibilă)", "Consolidarea pietrei și hidrofugare minerală, fără pelicule care rețin apa", 180, "m²", 45, 8100),
        item("Zugrăveli minerale", "Var/silicat", 700, "m²", 14, 9800),
        item("Protecție finală", "Strat final hidrofug, permeabil la vapori", 850, "m²", 4, 3400),
    ]),
    ("F", "Ferestre și uși", 3_420_371, 120_800, [
        item("Restaurarea ferestrelor istorice", "Restaurarea este preferată înlocuirii", 24, "buc", 1500, 36000),
        item("Restaurarea ușilor", "Decapare, reparații lemnărie, feronerie, vopsire", 14, "buc", 1700, 23800),
        item("Ușa principală istorică (lemn, geam sablat, mascaroane)", "Element definitoriu al intrării", 1, "buc", 9000, 9000),
        item("Feronerie", "Restaurarea balamalelor, încuietorilor și mânerelor originale", 1, "lot", 14000, 14000),
        item("Reproducerea elementelor dispărute", "Doar după documentație foto/istorică", 20, "buc", 1900, 38000),
    ]),
    ("G", "Interior", 11_399_348, 402_600, [
        item("Tencuieli interioare (var)", "Refăcute sau reparate; cantitate ipotetică", 2000, "m²", 40, 80000),
        item("Pardoseli (parchet cu desen geometric, piatră)", "Restaurare unde se păstrează", 800, "m²", 105, 84000),
        item("Tavane", "Reparații și finisaj de var", 800, "m²", 60, 48000),
        item("Stucaturi și muluri documentate (conservare/restaurare)", "Cantitate estimată; există doar urme în 2021", 320, "m²", 380, 121600),
        item("Scări și balustrade", "Restaurare, completări după model", 1, "lot", 36000, 36000),
        item("Elemente decorative pe pereți (panouri, dado)", "Panouri și dado din lemn sau stuc, acolo unde se păstrează", 150, "m²", 220, 33000),
    ]),
    ("H", "Instalații moderne", 15_720_115, 555_200, [
        item("Electricitate", "Cabluri, tablouri, prize; trasee discrete", 1100, "m²", 80, 88000),
        item("Iluminat interior", "Corpuri LED reversibile, trasee discrete", 1, "lot", 40000, 40000),
        item("Iluminat arhitectural exterior", "Fațadă, cupole, gard", 1, "lot", 55000, 55000),
        item("Apă și canalizare", "Rețele noi, grupuri sanitare, trasee prin spații tehnice", 1100, "m²", 32, 35200),
        item("Încălzire", "Sistem hidronic + pompă de căldură", 1100, "m²", 90, 99000),
        item("Ventilație", "Ventilație mecanică cu recuperare, trasee prin goluri existente", 1100, "m²", 60, 66000),
        item("Climatizare (control microclimat muzeal)", "Fără unități pe fațade", 1100, "m²", 75, 82500),
        item("Securitate (CCTV, alarmă, control acces)", "Montaj care să nu afecteze decorul", 1, "lot", 40000, 40000),
        item("Protecție antiincendiu", "Detecție, alarmă, stingere și evacuare, adaptate la clădire protejată", 1100, "m²", 45, 49500),
    ]),
    ("I", "Accesibilitate", 2_831_433, 100_000, [
        item("Rampă și acces pentru persoane cu mobilitate redusă", "Intrare din curte; fără modificarea fațadei principale", 1, "lot", 28000, 28000),
        item("Platformă/lift", "Platformă de ridicare reversibilă spre nivelul principal", 1, "lot", 45000, 45000),
        item("Semnalizare și pavaj tactil", "Marcaje tactile, semnalizare și indicatoare", 1, "lot", 9000, 9000),
        item("Toalete accesibile", "2 grupuri sanitare adaptate, în spații fără decor protejat", 2, "buc", 9000, 18000),
    ]),
    ("J", "Curte și exterior", 5_032_872, 177_750, [
        item("Restaurarea pavajului", "Suprafața curții este ipoteză", 450, "m²", 85, 38250),
        item("Drenaj", "Drenaj de suprafață și rigole, protecția soclului", 450, "m²", 30, 13500),
        item("Iluminat exterior", "Stâlpi joși și corpuri LED discrete pentru curte", 1, "lot", 22000, 22000),
        item("Vegetație", "Replantări și amenajare verde compatibilă cu istoricul curții", 1, "lot", 14000, 14000),
        item("Mobilier și terasă reversibilă", "Doar dacă CNMI o aprobă", 1, "lot", 24000, 24000),
        item("Restaurarea gardului și a porților forjate", "Poarta cu dragoni și bordura din fontă sunt elemente originale", 1, "lot", 38000, 38000),
        item("Indicatoare și panouri informative", "Panou istoric, hartă, QR către Temeliile Arhivate", 1, "lot", 12000, 12000),
        item("Spațiu pentru vizitatori", "Zonă de așteptare și informare în curte", 1, "lot", 16000, 16000),
    ]),
    ("K", "Digitalizare – Temeliile Arhivate", 3_484_840, 144_000, [
        item("Scanare 3D (înainte/în timpul/după)", "3 campanii", 1, "lot", 14000, 14000),
        item("Fotogrammetrie ornamente și fațade", "Bază de date pe elemente", 1, "lot", 12000, 12000),
        item("Model digital HBIM", "Model de informații pentru clădire istorică, cu stratul de restaurare", 1, "lot", 32000, 32000),
        item("Fotografiere profesională", "Documentare foto pe etape: înainte, în timpul, după", 1, "lot", 8000, 8000),
        item("Arhivă digitală", "Stocare și metadate 10 ani", 1, "lot", 6000, 6000),
        item("Reconstrucție 3D", "Modele 3D ale elementelor decorative pentru restaurare și prezentare", 1, "lot", 18000, 18000),
        item("Vizualizare înainte/după", "Comparații interactive pentru platformă", 1, "lot", 8000, 8000),
        item("Reconstrucție virtuală a aspectului istoric", "Bazată pe fotografii și arhive", 1, "lot", 20000, 20000),
        item("QR code pentru vizitatori", "Sistem QR cu conținut multilingv", 1, "lot", 1500, 1500),
        item("Integrare în harta Temeliile Arhivate", "Fișa monumentului în harta interactivă, cu stratul înainte/după", 1, "lot", 6500, 6500),
        item("Pagina dedicată monumentului", "Istorie, lucrări, buget, transparență", 1, "lot", 8000, 8000),
        item("Panou digital pentru transparență financiară", "Dashboard public: sume strânse, cheltuite, progres", 1, "lot", 10000, 10000),
    ]),
    ("L", "Management", 7_163_283, 296_000, [
        item("Project manager", "Normă întreagă, 30 de luni", 30, "lună", 2300, 69000),
        item("Arhitect (supraveghere de autor)", "Vizite de șantier și consultanță pe durata lucrărilor", 1, "lot", 32000, 32000),
        item("Inginer structurist", "Supravegherea consolidărilor", 1, "lot", 18000, 18000),
        item("Specialist restaurator (coordonare)", "Coordonarea restaurării elementelor decorative", 1, "lot", 42000, 42000),
        item("Diriginte de șantier", "Reper: ≈1,1% din lucrări la Avocatul Poporului; aici clădire mai complexă", 1, "lot", 40000, 40000),
        item("Responsabil financiar", "Normă parțială, 30 de luni", 30, "lună", 900, 27000),
        item("Juridic", "Contracte, acorduri cu Ministerul Culturii și MNAM, avize", 1, "lot", 16000, 16000),
        item("Contabilitate și audit extern", "Raportare către finanțatori, audit anual", 1, "lot", 20000, 20000),
        item("Marketing și comunicare", "Campanie de crowdfunding, lansare, evenimente", 1, "lot", 32000, 32000),
    ]),
]

# The reserve is not a donation target; the app marks it "blocked" (released only by a
# committee decision). It has its own key because L is Management in this report.
RESERVE = ("R", "Rezervă financiară (18%)", 16_845_500)
RESERVE_KEY = RESERVE[0]
DOCS_REQUIRED = {RESERVE_KEY: "decizii comitet"}

TARGET = mdl(110_431_613)
PRE_CONSTRUCTION_CASH = mdl(16_594_648)  # stages 1–4 plus related management/digitalization

SCENARIOS = [
    {"key": "minimal", "label": "Conservare de urgență", "recommended": False, "amount": mdl(24_067_989),
     "description": "Expertiză, releveu, scanare, studii, proiect de conservare; securizare, schele, protecții; acoperire și învelitoare, cupole, jgheaburi; fisuri, grinzi și tiranți; gard și poartă; securitate și parțial PSI; rezervă 18%, TVA. Doar oprește degradarea."},
    {"key": "complete", "label": "Restaurare completă", "recommended": True, "amount": mdl(110_431_613),
     "description": "Deviz A–L, integral. Varianta de bază recomandată."},
    {"key": "revitalization", "label": "Restaurare + revitalizare", "recommended": False, "amount": mdl(123_682_379),
     "description": "Scenariul complet + amenajare muzeală, sală de evenimente, cafenea cu terasă în curte, magazin, depozit/atelier, branding (Anexa M)."},
]

ADJUSTMENTS = [
    {"key": "overhead", "label": "Regie, organizare de șantier și profit antreprenor", "percent": 17, "amount": mdl(9_256_607)},
    {"key": "reserve", "label": "Rezervă financiară", "percent": 18, "amount": mdl(14_037_917)},
    {"key": "vat", "label": "TVA", "percent": 20, "amount": mdl(18_405_269)},
]

# Section 7. Nothing is committed; every source is a working assumption.
FUNDING_SOURCES = [
    {"name": "Programe UE și cooperare franco-moldovană (THRIVE, AFD, Expertise France)", "type": "eu", "planned_amount": mdl(38_651_065),
     "conditions": "Memorandum Moldova–Franța din 24.08.2025; componenta THRIVE este în pregătire, fără apel public verificat."},
    {"name": "Stat (Ministerul Culturii, Fondul Național al Culturii)", "type": "public", "planned_amount": mdl(22_086_323),
     "conditions": "Casa Herța este proprietate publică, gestionată de MNAM."},
    {"name": "Primăria municipiului Chișinău", "type": "municipality", "planned_amount": mdl(5_521_581), "conditions": ""},
    {"name": "Granturi (Creative Europe, Interreg NEXT RO–MD, fundații, ambasade)", "type": "grants", "planned_amount": mdl(11_043_161), "conditions": ""},
    {"name": "Sponsori corporativi", "type": "sponsors", "planned_amount": mdl(13_251_794),
     "conditions": "Deductibili până la 5% din venitul impozabil doar prin autoritate publică sau organizație necomercială; MNAM este instituție publică."},
    {"name": "Investiție privată / partener strategic", "type": "owner", "planned_amount": mdl(5_521_581),
     "conditions": "Concesiune cafenea, mecenat."},
    {"name": "Crowdfunding Temeliile Arhivate", "type": "crowdfunding", "planned_amount": mdl(3_312_948),
     "conditions": "Ținta ambițioasă (≈8.282 donatori la o donație medie de 400 MDL). Se poate colecta doar prin MNAM sau o organizație necomercială parteneră, cu acord scris."},
    {"name": "Donații private", "type": "donors", "planned_amount": mdl(2_208_632), "conditions": ""},
    {"name": "Contribuții în natură (materiale și servicii)", "type": "in_kind", "planned_amount": mdl(8_834_529), "conditions": ""},
]

DONATION_TIERS = [
    {"amount": mdl(50), "equivalent": "contribuție la restaurarea fațadei"},
    {"amount": mdl(100), "equivalent": "≈ 0,5% dintr-un ornament restaurat"},
    {"amount": mdl(250), "equivalent": "≈ 1,4% dintr-un ornament restaurat"},
    {"amount": mdl(500), "equivalent": "contribuție la restaurarea acoperișului și a cupolelor"},
    {"amount": mdl(1_000), "equivalent": "≈ 2,4% dintr-o fereastră istorică restaurată"},
    {"amount": mdl(5_000), "equivalent": "≈ 11,8% dintr-o fereastră istorică, plus numele în lista publică a donatorilor"},
    {"amount": mdl(10_000), "equivalent": "≈ 3,9% din restaurarea ușii principale istorice, plus menționare publică"},
]

# order, name, start month, end month, budget MDL, activities
PHASES = [
    (1, "Cercetare și expertiză", 1, 4, 2_060_654, "Expertiză, releveu, scanare, studii"),
    (2, "Proiectare", 4, 10, 4_089_847, "Proiecte și deviz"),
    (3, "Autorizare", 9, 12, 338_804, "Avize CNMI, autorizație"),
    (4, "Stabilizare", 12, 14, 5_136_219, "Securizare, schele, protecții"),
    (5, "Consolidare", 13, 20, 21_021_973, "Structură, cupole, acoperiș"),
    (6, "Restaurarea exteriorului", 19, 26, 15_306_726, "Fațadă, ornamente, tâmplărie"),
    (7, "Restaurarea interiorului", 22, 28, 11_399_348, "Tencuieli, parchet, stucaturi, scări"),
    (8, "Instalații și accesibilitate", 21, 28, 18_551_547, "Instalații, rampă, platformă"),
    (9, "Amenajarea curții", 27, 29, 5_032_872, "Pavaj, poartă, gard, iluminat"),
    (10, "Digitalizare", 1, 30, 3_484_840, "Scanări, HBIM, hartă, AR/VR, arhivă"),
    (11, "Recepția lucrărilor", 29, 30, 0, "Recepție la terminare, corecții (din management)"),
    (12, "Deschiderea clădirii", 30, 30, 0, "Lansare publică (marketing din management)"),
]

# name, probability %, impact EUR (net), mitigation, reserve EUR
RISKS = [
    ("Degradări structurale ascunse (inclusiv lucrările nefinalizate din 2005–2009)", 65, 240_000, "Expertiză și sondaje înainte de proiect; consolidare etapizată", 156_000),
    ("Infiltrații și umezeală cu degradarea finisajelor", 55, 90_000, "Acoperiș provizoriu imediat; drenaj; monitorizare", 49_500),
    ("Materiale istorice deteriorate (decor, stucaturi)", 50, 110_000, "Sondaje stratigrafice; restaurator pe șantier", 55_000),
    ("Descoperiri arheologice (curte, fundații)", 30, 50_000, "Supraveghere arheologică; buget dedicat", 15_000),
    ("Ornamente sau picturi ascunse sub straturi", 40, 50_000, "Cercetare timpurie, clauze de modificare", 20_000),
    ("Creșterea prețurilor materialelor și manoperei", 55, 140_000, "Clauze de ajustare; achiziții anticipate", 77_000),
    ("Curs valutar", 40, 70_000, "Contracte în MDL unde se poate; achiziții etapizate", 28_000),
    ("Lucrări suplimentare impuse la avizare (CNMI, PSI, seismic)", 45, 80_000, "Consultări timpurii cu CNMI și AIRM", 36_000),
    ("Întârzieri (autorizare, achiziții publice, șantier)", 55, 100_000, "Calendar cu marjă; pregătirea documentației de achiziție", 55_000),
    ("Necesitatea specialiștilor externi (decor aurit, stucaturi)", 40, 70_000, "Consultanță internațională punctuală", 28_000),
    ("Finanțare insuficientă sau decalaj de cash-flow", 50, 80_000, "Nu se începe șantierul fără angajamente pentru ≥50%; credit-punte", 40_000),
    ("Statut juridic și gestiune neclare (Ministerul Culturii, muzeul, municipiul)", 20, 70_000, "Acord scris privind beneficiarul, administratorul și platforma", 14_000),
    ("Suprapunere cu studiul franco-moldovan (reproiectare, abordări diferite)", 35, 50_000, "Coordonare cu Ministerul Culturii și cu experții francezi", 17_500),
    ("Vandalism sau incendiu în perioada de așteptare", 25, 100_000, "Securizare imediată, pază, asigurare", 25_000),
    ("Lipsa materialelor compatibile și a meșterilor", 35, 50_000, "Pre-calificare, instruire, import din România", 17_500),
]

SOURCES = [
    ("S1", "Munteanu A., Vila urbană Vladimir Herța, „perla barocă” din Chișinău, Studiul artelor și culturologie, 2022", "https://revista.amtap.md/wp-content/files_mf/166238520119.MunteanuA._Valorificarea_patrimoniului.pdf"),
    ("S2", "Ședința CNMI nr. 6 din 10.04.2014 (registre: nr. 792, nr. 349, Nucleul Istoric nr. 308)", "https://old.mc.gov.md/sites/default/files/06_sedinta_cnmi_nr._06_din_10.04.2014.docx"),
    ("S3", "MNAM – clădirile muzeului (Herța, Kligman, Dadiani)", "https://www.mnam.md/en/offices"),
    ("S4", "Radio Moldova – memorandumul cu Franța, 24.08.2025", "https://radiomoldova.md/p/57998"),
    ("S5", "Radio Moldova/TRM – Franța finanțează două conace", "https://radiomoldova.md/p/59136"),
    ("S6", "G4Media – Casa Herța, renovare din 2006 și memorandum", "https://www.g4media.ro/emmanuel-macron-anunta-restaurarea-a-doua-cladiri-istorice-din-chisinau-una-a-fost-renovata-prost-in-2006-am-constatat-ca-tencuiala-dupa-trei-luni-de-zile-a-inceput-sa-c.html"),
    ("S7", "Logos Press, 08.07.2026 – experți OPPIC și THRIVE", "https://logos-pres.md/en/news/french-experts-will-help-develop-feasibility-studies-for-the-herz-and-kligman-estates/"),
    ("S8", "Chișinău Vizitează – Casa Herța", "https://visit.chisinau.md/en/obiective_turistice/casa-herta/"),
    ("S9", "IPN – controverse privind fațada Casei Herța", "https://ipn.md/en/restoration-of-hertsa-houses-facade-arouses-controversy-7967_966972.html"),
    ("S10", "BNM – curs oficial (24.09.2026: 20,1669 MDL/EUR)", "https://bnm.md/print/node/15706"),
    ("S11", "Avocatul Poporului – grafic de execuție", "https://storage.mtender.gov.md/get/f2309160-121e-42bd-8b6e-9ea119585652-1743410444495"),
    ("S11-ref", "Repository UTM – MNAM, 1.783 m² restaurați în clădirea Dadiani", "https://www.repository.utm.md/handle/5014/27235"),
    ("S12", "PRO EX 2005 SRL – declarație lucrări", "https://storage.mtender.gov.md/get/09c43e1b-2c0c-40db-a293-038bf32ea313-1780565214406"),
    ("S12b", "Deviz cu preț var în pastă (2022)", "https://storage.mtender.gov.md/get/715ec4f9-d695-46fc-aa9c-28cbbc3ceb3a-1653710447852"),
    ("S13", "Ședința CNMI nr. 9 din 03.06.2022", "https://mc.gov.md/sites/default/files/decizii_-_sedinta_cnmi_09_din_03.06.2022.pdf"),
    ("S13b", "Fondul Național al Culturii (aprilie 2025)", "https://gov.md/ro/comunicate-de-presa/guvernul-sporeste-protectia-monumentelor-lucrarile-de-restaurare-monumentelor"),
    ("S14", "Moldova în Creative Europe, 05.01.2026", "https://culture.ec.europa.eu/node/3845"),
    ("S14b", "IPN – Creative Europe, proiecte de cooperare (apelul din 2016)", "https://ipn.md/en/moldovan-cultural-operators-eligible-for-creative-europe-program-7967_1030017.html"),
    ("S15", "Interreg NEXT România–RM, buget 97,3 mil. EUR", "https://gov.md/ro/comunicate-de-presa/noi-perspective-de-finantare-europeana-moldova-poate-accesa-bugete-mai-mari"),
    ("S16", "Sponsorizare: deducere 5% (Cod fiscal art. 36)", "https://monitorul.fisc.md/questions/1-291376-intrebare-si-raspuns-analogic-se-regaseste-la-nr-291372.html"),
    ("S17", "Forbes România – Palatul Administrativ Craiova", "https://www.forbes.ro/?p=520548"),
    ("S18", "Economedia – Palatul Administrativ Cluj", "https://economedia.ro/?p=367891"),
    ("S19", "Primăria Călărași – Primăria Veche", "https://primariacalarasi.ro/storage/2026/07/Cladirea-istorica-a-Primariei-Vechi-din-Calarasi-intra-in-restaurare.pdf"),
    ("S20", "Baumit – fișă tehnică tencuială minerală", "https://www.maxbau.ro/cs-content/cs-docs/FT_EDELPUTZ-9830-.pdf"),
    ("S22", "PNUD/UE – patru obiective de patrimoniu (≈72.000 EUR fiecare)", "https://www.undp.org/ro/moldova/press-releases/uniunea-europeana-si-pnud-sustin-restaurarea-patru-obiective-din-patrimoniul-cultural-istoric-al-republicii-moldova"),
]

DISCLAIMER = (
    "Casa Herța este proprietate publică (gestionată de MNAM), iar memorandumul Moldova–Franța din "
    "24.08.2025 prevede un studiu de fezabilitate franco-moldovan până la sfârșitul anului 2026. Acest "
    "raport este o estimare independentă, preliminară (±30%), care trebuie reconciliată cu acel studiu. "
    "Nu există releveu, expertiză tehnică sau deviz public, iar suprafața (1.100 m², interval "
    "800–1.500 m²) este o ipoteză. Colectarea de fonduri cere acord scris cu Ministerul Culturii și MNAM."
)

FACTS = {
    "area_built_m2": 1100,
    "area_basis": "assumption",
    "yard_m2": 450,
    "protection": "Monument de importanță națională, nr. 792 în Registrul monumentelor (Chișinău) și nr. 349 în Registrul monumentelor RM ocrotite de stat; parte din Nucleul Istoric Chișinău (nr. 308)",
    "ownership": "Proprietate publică, gestionată de Muzeul Național de Artă al Moldovei (MNAM)",
    "cadastral_number": "",
    "current_condition": "Abandonat din 1986/1989; interioare vandalizate, doar unele muluri păstrate (2021); lucrările din 2005–2009 au rămas ineficiente și nefinalizate, iar tencuiala fațadei refăcută în 2007 a început să cadă",
    "elements_to_conserve": [
        "Fațada bogat ornamentată (cornișă cu denticul și friză, ancadramente cu cartușe și măști)",
        "Basorelieful cu amorași muzicanți", "Cupolele și parapetul forjat cu grilaj de fontă",
        "Ușa principală din lemn cu geam sablat și mascaroane", "Poarta forjată cu dragoni și gardul de fontă",
        "Ferestrele cu colonete ionice", "Muluri, stucaturi și urmele decorului interior",
        "Parchetul geometric acolo unde se păstrează",
    ],
}
