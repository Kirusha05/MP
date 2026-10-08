"""Data for the Conacul Cazimir-Cheșco project, transcribed from
documents/Raport_financiar_Conacul_Cazimir_Chesco.docx (report date 07.10.2026).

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
    ("A", "Cercetare și proiectare", 4_808_596, 198_700, [
        item("Expertiză tehnică", "Structură, zidărie, planșee, acoperiș; starea reală nu este documentată public", 1, "set", 13000, 13000),
        item("Releveu arhitectural", "Planuri, secțiuni, fațade 1:50", 800, "m²", 6.5, 5200),
        item("Scanare 3D și fotogrammetrie", "Nor de puncte, fațade ornamentale, scara metalică", 1, "lot", 10000, 10000),
        item("Cercetare istorică și arhivistică", "Arhive MD/RO/RU, fotografii și hărți istorice", 1, "lot", 8000, 8000),
        item("Studiu stratigrafic și analiza materialelor", "Mortare, vopsele, stucaturi, cărămidă/piatră", 1, "lot", 10000, 10000),
        item("Studiu geotehnic", "Foraje, umiditate, fundații", 1, "lot", 5500, 5500),
        item("Proiect de restaurare", "Execuție + deviz", 1, "lot", 52000, 52000),
        item("Proiect de arhitectură", "Funcțiune, accesibilitate, grădină", 1, "lot", 21000, 21000),
        item("Proiect de structură/rezistență", "Consolidare și antiseismic", 1, "lot", 18000, 18000),
        item("Proiect de instalații", "Electrice, termice, ventilare, PSI, securitate", 1, "lot", 23000, 23000),
        item("Documentație pentru autorizare și avize", "CNMI, urbanism, PSI, verificări", 1, "lot", 11000, 11000),
        item("Diriginte de proiect / coordonare proiectare", "Coordonarea proiectanților, verificarea documentației înainte de avizare", 1, "lot", 9000, 9000),
        item("Consultanță de specialitate", "Restaurator-expert atestat, istoric de artă, recomandări de metodă", 1, "lot", 13000, 13000),
    ]),
    ("B", "Lucrări de urgență", 3_366_574, 118_900, [
        item("Securizarea șantierului și paza", "Gard, acces controlat, pază; coordonare cu cursurile din curte", 1, "lot", 17000, 17000),
        item("Schele (fațade și fronton)", "Închiriere + montaj 18 luni", 600, "m²", 24, 14400),
        item("Închiderea golurilor și protecția tâmplăriei", "Panouri OSB/lemn pe ferestre și uși; protejarea grilajelor și a geamurilor", 1, "lot", 9000, 9000),
        item("Protecție împotriva ploii", "Acoperire provizorie a acoperișului și frontonului", 1, "lot", 18000, 18000),
        item("Drenaj temporar", "Rigole și evacuarea apei de ploaie departe de soclu", 1, "lot", 6500, 6500),
        item("Consolidări provizorii", "Sprijiniri, tiranți provizorii", 1, "lot", 22000, 22000),
        item("Protejarea elementelor decorative", "Cutii de protecție pentru friză, medalion, ancadramente și scara metalică", 1, "lot", 16000, 16000),
        item("Evacuarea materialelor degradate și a intervențiilor incompatibile", "Moloz, tencuieli cu ciment, instalații vechi", 1, "lot", 16000, 16000),
    ]),
    ("C", "Consolidare structurală", 9_115_798, 321_950, [
        item("Consolidarea fundațiilor", "Subzidiri locale, injecții, hidroizolație orizontală", 90, "m", 600, 54000),
        item("Consolidarea zidăriei", "Injecții cu mortar de var", 720, "m²", 85, 61200),
        item("Reparația fisurilor", "Cusături și injecții compatibile", 200, "m", 60, 12000),
        item("Pereți portanți (intervenții locale)", "Zone cu degradări, goluri vechi", 300, "m²", 100, 30000),
        item("Planșee", "Planșee peste semi-demisol; stare necunoscută", 550, "m²", 105, 57750),
        item("Grinzi, arce și elemente structurale", "Arcele ferestrelor din semi-demisol, buiandrugi", 1, "lot", 14000, 14000),
        item("Scări (consolidare)", "Scara exterioară metalică și scările interioare", 1, "lot", 14000, 14000),
        item("Consolidări antiseismice", "Soluții minime, reversibile; doar dacă expertiza le recomandă", 1, "lot", 48000, 48000),
        item("Injectări (mortar de var)", "Injecții în fisuri și goluri din zidărie, cu mortar de var fluid", 1, "lot", 17000, 17000),
        item("Tiranți și elemente metalice", "Tiranți din inox la arcele ferestrelor și la colțuri, dacă expertiza îi recomandă", 1, "lot", 14000, 14000),
    ]),
    ("D", "Acoperiș", 3_980_994, 140_600, [
        item("Șarpantă", "Restaurare/înlocuire parțială, lemn de aceeași esență", 480, "m²", 90, 43200),
        item("Tratament lemn", "Antifungic/ignifug, 2 straturi", 480, "m²", 9, 4320),
        item("Învelitoare compatibilă", "Tablă fălțuită/țiglă după modelul istoric", 480, "m²", 75, 36000),
        item("Hidroizolație, ventilare, termoizolație", "Membrane permeabile la vapori", 480, "m²", 32, 15360),
        item("Fronton: structură, cornișă și învelitoare", "Element definitoriu al fațadei principale", 1, "lot", 16000, 16000),
        item("Coșuri", "Refacerea coșurilor de fum din cărămidă și a coronamentelor", 1, "lot", 8000, 8000),
        item("Jgheaburi și burlane", "Înlocuirea sistemului existent, vizibil degradat", 110, "m", 52, 5720),
        item("Elemente metalice de acoperiș", "Parazăpezi, scări de acces, șorțuri și coamă din tablă", 1, "lot", 12000, 12000),
    ]),
    ("E", "Fațadă", 6_732_864, 237_790, [
        item("Curățarea fațadei", "Metode blânde", 600, "m²", 14, 8400),
        item("Îndepărtarea tencuielilor și vopselelor incompatibile", "Include tencuiala cenușie cu ciment de pe anexa din dreapta", 600, "m²", 20, 12000),
        item("Restaurarea tencuielilor istorice", "Mortar de var", 380, "m²", 80, 30400),
        item("Refacerea zonelor lipsă", "Zone cu desprinderi mari", 100, "m²", 110, 11000),
        item("Restaurarea ornamentelor", "Coronamente de ferestre, rozete, ghirlande; număr estimat", 90, "buc", 650, 58500),
        item("Cornișe", "Cornișa frontonului și cornișele corpurilor laterale, restaurare după profil", 90, "m", 290, 26100),
        item("Ancadramente", "Ferestre și uși", 16, "buc", 900, 14400),
        item("Pilaștri", "Consolidare, completare, finisaj", 10, "buc", 1400, 14000),
        item("Elemente decorative mari", "Friza florală stucată, medalionul datat 1858 și cornișa frontonului", 1, "lot", 28000, 28000),
        item("Soclu și semi-demisol", "Curățare, completări, tratament împotriva umezelii ascensionale", 74, "m", 260, 19240),
        item("Tratamente pentru zona de soclu", "Consolidarea tencuielii și hidrofugare minerală compatibilă", 110, "m²", 45, 4950),
        item("Zugrăveli minerale", "Var/silicat", 600, "m²", 14, 8400),
        item("Protecție finală", "Strat hidrofug, permeabil la vapori", 600, "m²", 4, 2400),
    ]),
    ("F", "Ferestre și uși", 2_452_021, 86_600, [
        item("Restaurarea ferestrelor istorice", "Restaurarea este preferată înlocuirii", 26, "buc", 1500, 39000),
        item("Restaurarea ușilor", "Decapare, reparații lemnărie, feronerie, vopsire", 8, "buc", 1700, 13600),
        item("Ușa principală istorică", "Stare necunoscută", 1, "buc", 7000, 7000),
        item("Feronerie și grilaje", "Conservare sau refacere fără aspect intruziv", 1, "lot", 8000, 8000),
        item("Reproducerea elementelor dispărute", "Doar după documentație foto/istorică", 10, "buc", 1900, 19000),
    ]),
    ("G", "Interior", 4_778_043, 168_750, [
        item("Tencuieli interioare", "Var, refăcute sau reparate; cantitate ipotetică", 1600, "m²", 40, 64000),
        item("Pardoseli", "Parchet/piatră; restaurare unde se păstrează", 550, "m²", 105, 57750),
        item("Tavane", "Reparații și finisaj de var", 550, "m²", 60, 33000),
        item("Scări interioare și balustrade", "Dacă există; necesită cercetare", 1, "lot", 14000, 14000),
    ]),
    ("H", "Instalații moderne", 10_776_433, 380_600, [
        item("Electricitate", "Cabluri, tablouri, prize; trasee discrete", 800, "m²", 80, 64000),
        item("Iluminat interior", "Corpuri LED reversibile, trasee discrete", 1, "lot", 26000, 26000),
        item("Iluminat arhitectural exterior", "Fațadă și grădină", 1, "lot", 30000, 30000),
        item("Apă și canalizare", "Rețele noi, grupuri sanitare, trasee prin spații tehnice", 800, "m²", 32, 25600),
        item("Încălzire", "Sistem hidronic + pompă de căldură", 800, "m²", 90, 72000),
        item("Ventilație", "Ventilație mecanică cu recuperare, trasee prin goluri existente", 800, "m²", 60, 48000),
        item("Climatizare", "Control microclimat; fără unități pe fațade", 800, "m²", 55, 44000),
        item("Securitate", "CCTV, alarmă, control acces", 1, "lot", 26000, 26000),
        item("Protecție antiincendiu", "Detecție, alarmă, stingere, evacuare", 800, "m²", 45, 36000),
        item("Internet și rețea structurată", "Cablare structurată, Wi-Fi, trasee discrete", 1, "lot", 9000, 9000),
    ]),
    ("I", "Accesibilitate", 2_279_303, 80_500, [
        item("Rampă și acces pentru mobilitate redusă", "Dinspre curte; fără modificarea fațadei principale", 1, "lot", 22000, 22000),
        item("Platformă/lift", "Platformă de ridicare reversibilă spre nivelul principal", 1, "lot", 34000, 34000),
        item("Semnalizare și pavaj tactil", "Marcaje tactile, semnalizare și indicatoare", 1, "lot", 6500, 6500),
        item("Toalete accesibile", "2 grupuri sanitare adaptate, în spații fără decor protejat", 2, "buc", 9000, 18000),
    ]),
    ("J", "Curte și grădină", 4_289_621, 151_500, [
        item("Restaurarea pavajului", "Suprafața grădinii/curții este ipoteză", 500, "m²", 85, 42500),
        item("Drenaj", "De suprafață și rigole, protecția soclului", 500, "m²", 30, 15000),
        item("Iluminat de alei", "Stâlpi joși și corpuri LED discrete", 1, "lot", 14000, 14000),
        item("Vegetație și restaurarea grădinii", "Casa a fost construită în mijlocul unei grădini", 1, "lot", 24000, 24000),
        item("Mobilier urban", "Bănci, coșuri, suporturi pentru biciclete, amplasate reversibil", 1, "lot", 16000, 16000),
        item("Restaurarea gardului și a porților", "Dacă se păstrează; existența lor nu este confirmată", 1, "lot", 22000, 22000),
        item("Indicatoare și panouri informative", "Panou istoric, hartă, QR către Temeliile Arhivate", 1, "lot", 8000, 8000),
        item("Spațiu pentru vizitatori", "Zonă de așteptare și informare în curte", 1, "lot", 10000, 10000),
    ]),
    ("K", "Digitalizare – Temeliile Arhivate", 2_468_429, 102_000, [
        item("Scanare 3D (înainte/în timpul/după)", "3 campanii", 1, "lot", 9000, 9000),
        item("Fotogrammetrie ornamente și fațade", "Bază de date pe elemente", 1, "lot", 8000, 8000),
        item("Model digital HBIM", "Model de informații pentru clădire istorică, cu stratul de restaurare", 1, "lot", 20000, 20000),
        item("Fotografiere profesională", "Documentare foto pe etape: înainte, în timpul, după", 1, "lot", 6000, 6000),
        item("Arhivă digitală", "Stocare și metadate 10 ani", 1, "lot", 5000, 5000),
        item("Reconstrucție 3D", "Modele 3D ale elementelor decorative", 1, "lot", 12000, 12000),
        item("Vizualizare înainte/după", "Pornind de la fotografiile și randarea furnizate", 1, "lot", 6000, 6000),
        item("Reconstrucție virtuală a aspectului istoric", "Bazată pe fotografii și arhive", 1, "lot", 12000, 12000),
        item("QR code pentru vizitatori", "Conținut multilingv", 1, "lot", 1500, 1500),
        item("Integrare în harta Temeliile Arhivate", "Fișa monumentului, cu stratul înainte/după", 1, "lot", 6500, 6500),
        item("Pagina dedicată monumentului", "Istorie, lucrări, buget, transparență", 1, "lot", 8000, 8000),
        item("Panou digital pentru transparență financiară", "Dashboard public: sume strânse, cheltuite, progres", 1, "lot", 8000, 8000),
    ]),
    ("L", "Management", 5_319_222, 219_800, [
        item("Project manager", "Normă întreagă, 24 de luni", 24, "lună", 2300, 55200),
        item("Arhitect (supraveghere de autor)", "Vizite de șantier și consultanță", 1, "lot", 22000, 22000),
        item("Inginer structurist", "Supravegherea consolidărilor", 1, "lot", 12000, 12000),
        item("Specialist restaurator (coordonare)", "Coordonarea restaurării elementelor decorative", 1, "lot", 30000, 30000),
        item("Diriginte de șantier", "Reper: ≈1,1% din lucrări la Avocatul Poporului; aici mai mult, pentru o clădire mică", 1, "lot", 28000, 28000),
        item("Responsabil financiar", "Normă parțială, 24 de luni", 24, "lună", 900, 21600),
        item("Juridic", "Contracte, acorduri cu AMTAP și Ministerul Culturii, avize", 1, "lot", 12000, 12000),
        item("Contabilitate și audit extern", "Raportare către finanțatori, audit anual", 1, "lot", 15000, 15000),
        item("Marketing și comunicare", "Campanie de crowdfunding, lansare, evenimente", 1, "lot", 24000, 24000),
    ]),
]

# The reserve is not a donation target; the app marks it "blocked" (released only by a
# committee decision). It has its own key because L is Management in this report.
RESERVE = ("R", "Rezervă financiară (18%)", 10_866_221)
RESERVE_KEY = RESERVE[0]
DOCS_REQUIRED = {RESERVE_KEY: "decizii comitet"}

TARGET = mdl(71_234_117)
PRE_CONSTRUCTION_CASH = mdl(12_068_994)  # stages 1–4 plus related management/digitalization

SCENARIOS = [
    {"key": "minimal", "label": "Conservare de urgență", "recommended": False, "amount": mdl(14_965_385),
     "description": "Expertiză, releveu, scanare, studii; securizare, schele, protecții; acoperiș provizoriu și învelitoare, fronton, jgheaburi; fisuri, grinzi și tiranți; securitate și parțial PSI; rezervă 18%, TVA. Doar oprește degradarea."},
    {"key": "complete", "label": "Restaurare completă", "recommended": True, "amount": mdl(71_234_117),
     "description": "Deviz A–L, integral. Varianta de bază recomandată."},
    {"key": "revitalization", "label": "Restaurare + revitalizare", "recommended": False, "amount": mdl(80_923_280),
     "description": "Scenariul complet + sală de concerte/expoziție, studio, cafenea în grădină, recepție/magazin, atelier, branding (Anexa M)."},
]

ADJUSTMENTS = [
    {"key": "overhead", "label": "Regie, organizare de șantier și profit antreprenor", "percent": 17, "amount": mdl(5_784_317)},
    {"key": "reserve", "label": "Rezervă financiară", "percent": 18, "amount": mdl(9_055_184)},
    {"key": "vat", "label": "TVA", "percent": 20, "amount": mdl(11_872_353)},
]

# Section 7. Nothing is committed; every source is a working assumption.
FUNDING_SOURCES = [
    {"name": "Stat (Ministerul Culturii, Fondul Național al Culturii, buget AMTAP)", "type": "public", "planned_amount": mdl(28_493_647),
     "conditions": "Clădire publică în gestiunea AMTAP. Încercările de a obține granturi pentru consolidare au eșuat până acum."},
    {"name": "Programe UE și cooperare internațională (Interreg, Europa Creativă, UE/PNUD)", "type": "eu", "planned_amount": mdl(10_685_118), "conditions": ""},
    {"name": "Granturi (fundații, ambasade, programe de patrimoniu)", "type": "grants", "planned_amount": mdl(8_548_094), "conditions": ""},
    {"name": "Primăria municipiului Chișinău", "type": "municipality", "planned_amount": mdl(3_561_706), "conditions": ""},
    {"name": "Sponsori corporativi", "type": "sponsors", "planned_amount": mdl(7_123_412),
     "conditions": "Deductibili până la 5% din venitul impozabil doar prin autoritate publică sau organizație necomercială."},
    {"name": "Investiție privată / partener strategic", "type": "owner", "planned_amount": mdl(1_424_682),
     "conditions": "Concesiune cafenea, mecenat."},
    {"name": "Crowdfunding Temeliile Arhivate", "type": "crowdfunding", "planned_amount": mdl(2_849_365),
     "conditions": "Ținta ambițioasă (≈7.100 donatori la o donație medie de 400 MDL). Se poate colecta doar prin AMTAP sau o organizație necomercială, cu acord scris."},
    {"name": "Donații private", "type": "donors", "planned_amount": mdl(1_424_682), "conditions": ""},
    {"name": "Contribuții în natură (materiale și servicii)", "type": "in_kind", "planned_amount": mdl(7_123_412), "conditions": ""},
]

DONATION_TIERS = [
    {"amount": mdl(50), "equivalent": "contribuție la restaurarea fațadei"},
    {"amount": mdl(100), "equivalent": "≈ 0,5% dintr-un element ornamental restaurat"},
    {"amount": mdl(250), "equivalent": "≈ 1,4% dintr-un element ornamental restaurat"},
    {"amount": mdl(500), "equivalent": "≈ 0,06 m² de acoperiș restaurat"},
    {"amount": mdl(1_000), "equivalent": "≈ 2,4% dintr-o fereastră istorică restaurată"},
    {"amount": mdl(5_000), "equivalent": "≈ 11,8% dintr-o fereastră istorică, plus numele în lista publică a donatorilor"},
    {"amount": mdl(10_000), "equivalent": "≈ 5% din restaurarea ușii principale istorice, plus menționare publică"},
]

# order, name, start month, end month, budget MDL, activities
PHASES = [
    (1, "Cercetare și expertiză", 1, 4, 1_565_758, "Expertiză, releveu, scanare, studii"),
    (2, "Proiectare", 4, 9, 2_976_634, "Proiecte și deviz"),
    (3, "Autorizare", 8, 10, 266_203, "Avize CNMI, autorizație"),
    (4, "Stabilizare", 10, 12, 3_366_574, "Securizare, schele, protecții"),
    (5, "Consolidare și acoperiș", 11, 16, 13_096_792, "Structură, fronton, acoperiș"),
    (6, "Restaurarea exteriorului", 14, 20, 9_184_885, "Fațadă, ornamente, tâmplărie"),
    (7, "Restaurarea interiorului", 17, 22, 4_778_043, "Tencuieli, pardoseli, tavane, scări"),
    (8, "Instalații și accesibilitate", 16, 22, 13_055_736, "Instalații, rampă, platformă"),
    (9, "Amenajarea curții", 21, 23, 4_289_621, "Pavaj, grădină, gard, iluminat"),
    (10, "Digitalizare", 1, 24, 2_468_429, "Scanări, HBIM, hartă, AR/VR, arhivă"),
    (11, "Recepția lucrărilor", 23, 24, 0, "Recepție la terminare, corecții (din management)"),
    (12, "Deschiderea clădirii", 24, 24, 0, "Lansare publică (marketing din management)"),
]

# name, probability %, impact EUR (net), mitigation, reserve EUR
RISKS = [
    ("Degradări structurale ascunse (nu există expertiză publică)", 60, 170_000, "Expertiză și sondaje înainte de proiect; consolidare etapizată", 102_000),
    ("Infiltrații și umezeală (acoperiș spart, burlane degradate, soclu umed)", 65, 70_000, "Acoperiș provizoriu imediat; drenaj; monitorizare", 45_500),
    ("Ornamente și tencuieli istorice mai degradate decât se vede în fotografii", 50, 70_000, "Sondaje stratigrafice; restaurator pe șantier", 35_000),
    ("Descoperiri arheologice (grădină, fundații)", 30, 35_000, "Supraveghere arheologică; buget dedicat", 10_500),
    ("Ornamente sau picturi ascunse sub straturi", 35, 35_000, "Cercetare timpurie, clauze de modificare", 12_250),
    ("Creșterea prețurilor materialelor și manoperei", 55, 95_000, "Clauze de ajustare; achiziții anticipate", 52_250),
    ("Curs valutar", 40, 45_000, "Contracte în MDL unde se poate; achiziții etapizate", 18_000),
    ("Lucrări suplimentare impuse la avizare (CNMI, PSI, seismic)", 45, 55_000, "Consultări timpurii cu CNMI și AIRM", 24_750),
    ("Întârzieri (autorizare, achiziții publice, șantier)", 55, 70_000, "Calendar cu marjă; pregătirea documentației de achiziție", 38_500),
    ("Lipsa specialiștilor în restaurare (stucaturi, lemn, fier forjat)", 40, 45_000, "Consultanță externă punctuală; pre-calificare", 18_000),
    ("Finanțare insuficientă sau decalaj de cash-flow (granturi pentru consolidare au eșuat până acum)", 55, 60_000, "Nu se începe șantierul fără angajamente pentru ≥50%; credit-punte", 33_000),
    ("Statut juridic și gestiune neclare (stat / AMTAP / Ministerul Culturii; adresă duală Lazo 24 / 31 August 137)", 30, 50_000, "Acord scris privind beneficiarul, administratorul și platforma; extras cadastral", 15_000),
    ("Risc de privatizare a monumentului (avertisment al Curții de Conturi, 2015)", 10, 60_000, "Condiționarea finanțării de menținerea în proprietate publică", 6_000),
    ("Conflict de utilizare cu AMTAP/ARTCOR (cursuri, evenimente în curte) pe durata șantierului", 40, 25_000, "Plan de etapizare și acces separat; acord cu utilizatorii", 10_000),
    ("Vandalism sau incendiu în perioada de așteptare", 25, 70_000, "Securizare imediată, pază, asigurare", 17_500),
]

SOURCES = [
    ("S1", "Save Chișinău – Conacul Cazimir-Cheșco, cartierul cultural și planurile de restaurare (iulie 2022)", "https://savechisinau.org/conacul-cazimir-chesco-cartierul-cultural-si-planurile-de-restaurare-a-monumentului-istoric-a/"),
    ("S2", "Chișinău Vizitează – Conacul urban al familiei Cheșco", "https://visit.chisinau.md/en/obiective_turistice/conacul-urban-al-familiei-chesco/"),
    ("S3", "Ziarul Național – Regina Serbiei, într-un conac din Chișinău (18.03.2015)", "https://www.ziarulnational.md/regina-serbiei-intr-un-conac-din-chisinau/"),
    ("S4", "Primăria Chișinău – Monumente istorice de categorie națională (poz. 159)", "https://cultura.chisinau.md/wp-content/uploads/2024/05/Monumente-istorice-de-categorie-nationala.pdf"),
    ("S5", "Wikipedia – List of palaces and manor houses in Moldova", "https://en.wikipedia.org/wiki/List_of_palaces_and_manor_houses_in_Moldova"),
    ("S6", "CNMI – decizii ședința nr. 10 din 24.06.2025 (str. 31 August 1989 nr. 137)", "https://mc.gov.md/sites/default/files/file-cloud/decizii-cnmi10-23-24062025.pdf"),
    ("S7", "ARTCOR – FIC 2026 (Grădina și Curtea Cheșco)", "https://artcor.md/fic2026-promo"),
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
    "Nu există releveu, expertiză tehnică sau deviz public pentru imobil. Conacul pare a fi proprietate "
    "publică, în gestiunea Academiei de Muzică, Teatru și Arte Plastice (AMTAP); proiectul este "
    "realizabil doar cu acordul scris al administratorului și al Ministerului Culturii. Suprafața "
    "(800 m²) este o ipoteză. Toate cifrele sunt estimări preliminare (±30%)."
)

FACTS = {
    "area_built_m2": 800,
    "area_basis": "assumption",
    "yard_m2": 1000,
    "protection": "Monument de importanță națională (arhitectură și istorie), poziția 159 (nr. 254) în lista monumentelor de categorie națională din Chișinău",
    "ownership": "Pare proprietate publică, în gestiunea AMTAP",
    "cadastral_number": "",
    "current_condition": "Degradare: în 2015 acoperiș spart, pereți deterioraţi, uși încuiate cu lanț; în 2022 necesită consolidare și restaurare. Tencuială căzută pe zone mari și instalații aeriene. Nu au fost găsite lucrări de restaurare finalizate",
    "elements_to_conserve": [
        "Frontispiciul cu medalion datat 1858", "Friza florală stucată", "Cornișele și coronamentele ferestrelor",
        "Ferestrele cu arc", "Scara metalică forjată", "Grădina și amplasarea retrasă de la stradă",
        "Eventuale stucaturi și pardoseli interioare",
    ],
}
