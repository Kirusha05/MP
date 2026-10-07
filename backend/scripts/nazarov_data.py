"""Data for the Conacul Nazarov project, transcribed from
documents/Raport_financiar_Conacul_Nazarov.docx (report date 30.09.2026).

Amounts in the report are EUR/MDL; everything here is converted to MDL bani with the
report's planning rate. Line-item MDL totals are computed from the EUR figures.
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


# (key, name, section-11 approved budget in MDL, documents required, items)
CATEGORIES = [
    ("A", "Cercetare și proiectare", 3_676_507, [
        item("Expertiză tehnică", "Stare structură, zidărie, planșee, acoperiș", 1, "set", 9000, 9000),
        item("Releveu arhitectural", "Planuri, secțiuni, fațade la 1:50", 820, "m²", 6, 4920),
        item("Scanare 3D pentru proiectare", "LiDAR + fotogrammetrie, nor de puncte", 1, "lot", 7500, 7500),
        item("Studiu istoric", "Arhive, cadastru istoric, foto de epocă", 1, "lot", 6000, 6000),
        item("Studiu geotehnic", "Foraje, încercări, umiditate fundație", 1, "lot", 4500, 4500),
        item("Analiza materialelor originale", "Sondaje stratigrafice, analize de laborator", 1, "lot", 8000, 8000),
        item("Proiect de restaurare", "Documentație de execuție + deviz", 1, "lot", 38000, 38000),
        item("Proiect de arhitectură", "Reorganizare funcțională, mansardă, accesibilitate", 1, "lot", 18000, 18000),
        item("Proiect de rezistență", "Consolidare, antiseismic", 1, "lot", 15000, 15000),
        item("Proiect de instalații", "Electrice, termice, ventilare, PSI", 1, "lot", 20000, 20000),
        item("Avize și autorizații", "CNMI, certificat urbanism, autorizație construire, verificări", 1, "lot", 9000, 9000),
        item("Consultanță specialiști patrimoniu", "Restaurator-expert, istoric de artă, supraveghere arheologică", 1, "lot", 12000, 12000),
    ]),
    ("B", "Lucrări de urgență", 1_987_666, [
        item("Securizarea clădirii", "Gard, sigilare goluri, pază, evacuare vegetație", 1, "lot", 14000, 14000),
        item("Schele", "Închiriere + montaj pentru fațade și acoperiș (18 luni)", 600, "m²", 22, 13200),
        item("Protecția elementelor istorice", "Cochilii, capiteluri, cornișe, serliana", 1, "lot", 18000, 18000),
        item("Lucrări temporare", "Acoperire provizorie, sprijiniri de urgență", 1, "lot", 16000, 16000),
        item("Protecție împotriva infiltrațiilor", "Drenare provizorie, protecții, hidrofugări locale", 1, "lot", 9000, 9000),
    ]),
    ("C", "Structura clădirii", 7_523_117, [
        item("Consolidarea fundației", "Subzidiri locale / injecții, hidroizolație orizontală", 80, "m", 650, 52000),
        item("Consolidarea pereților", "Injecții, cusături, tiranți, refacere zone degradate", 560, "m²", 95, 53200),
        item("Consolidarea planșeelor", "Planșee peste demisol și parter", 660, "m²", 110, 72600),
        item("Consolidarea structurii acoperișului", "Legături, centuri, reazeme", 1, "lot", 18000, 18000),
        item("Reparația fisurilor", "Cusături, injecții compatibile cu varul", 180, "m", 55, 9900),
        item("Intervenții antiseismice", "Centuri discrete, tiranți, compozite minimale", 1, "lot", 60000, 60000),
    ]),
    ("D", "Acoperiș", 3_372_803, [
        item("Șarpantă", "Reparație + înlocuire parțială cu lemn de esență identică", 480, "m²", 85, 40800),
        item("Învelitoare", "Țiglă ceramică/tablă după modelul istoric", 480, "m²", 70, 33600),
        item("Hidroizolație și ventilare", "Membrană vapor-permeabilă, șorțuri", 480, "m²", 28, 13440),
        item("Sistem pluvial", "Jgheaburi/burlane din tablă zincată/cupru-zinc", 110, "m", 48, 5280),
        item("Elemente metalice", "Coșuri, parazăpezi, paratrăsnet", 1, "lot", 12000, 12000),
        item("Elemente decorative de acoperiș", "Lucarna/mansarda, ornamente", 1, "lot", 14000, 14000),
    ]),
    ("E", "Fațadă", 3_955_228, [
        item("Curățarea fațadei", "Metode blânde (microabraziune, compreșe)", 500, "m²", 14, 7000),
        item("Înlăturarea materialelor incompatibile", "Ciment, vopsele sintetice, graffiti, cabluri", 500, "m²", 11, 5500),
        item("Restaurarea tencuielii istorice", "Tencuieli pe bază de var, completări", 280, "m²", 75, 21000),
        item("Restaurarea cărămizii aparente", "Rostuire cu mortar de var, înlocuiri punctuale", 220, "m²", 85, 18700),
        item("Restaurarea ornamentelor", "Cochilii, ghirlande, capiteluri", 60, "buc", 450, 27000),
        item("Cornișe", "Reprofilare trasă, restaurare", 95, "m", 210, 19950),
        item("Ancadramente", "Restaurare ancadramente ferestre/uși", 29, "buc", 620, 17980),
        item("Soclu", "Piatră/tencuială, hidrofugare compatibilă", 80, "m", 240, 19200),
        item("Zugrăveli minerale", "Var / silicat, 2 straturi", 280, "m²", 12, 3360),
    ]),
    ("F", "Tâmplărie", 2_013_149, [
        item("Restaurarea ferestrelor istorice", "Restaurare, geam, etanșare discretă", 26, "buc", 1150, 29900),
        item("Restaurarea ușilor", "Inclusiv ușa principală", 7, "buc", 1600, 11200),
        item("Feronerie", "Balamale, încuietori, grilaje", 1, "lot", 9000, 9000),
        item("Reproducerea elementelor dispărute", "Replici după fotografii/modele", 12, "buc", 1750, 21000),
    ]),
    ("G", "Interior", 7_159_278, [
        item("Tencuieli interioare", "Var, pereți și glafuri", 1500, "m²", 38, 57000),
        item("Pardoseli", "Restaurare parchet/piatră/mozaic", 650, "m²", 95, 61750),
        item("Tavane", "Restaurare / refacere tradițională", 650, "m²", 52, 33800),
        item("Stucaturi", "Sondaje și restaurare (cantitate necunoscută)", 1, "lot", 25000, 25000),
        item("Scări", "Scară principală + acces demisol", 2, "buc", 14000, 28000),
        item("Balustrade", "Restaurare / replică", 35, "m", 380, 13300),
        item("Sobe și alte elemente istorice", "Dacă există", 1, "lot", 12000, 12000),
        item("Picturi/ornamente descoperite", "Conservare-restaurare în urma sondajelor", 1, "lot", 22000, 22000),
    ]),
    ("H", "Instalații moderne", 8_766_682, [
        item("Electricitate și iluminat", "Trasee discrete, corpuri compatibile", 820, "m²", 75, 61500),
        item("Apă și canalizare", "Grupuri sanitare, racorduri", 820, "m²", 28, 22960),
        item("Încălzire", "Sistem hidronic discret + pompă de căldură", 820, "m²", 85, 69700),
        item("Ventilație", "Recuperare de căldură, trasee în spații tehnice", 820, "m²", 55, 45100),
        item("Climatizare", "Sistem discret, fără intervenții pe fațade", 820, "m²", 60, 49200),
        item("Sistem antiincendiu", "Detecție, stingere, evacuare", 820, "m²", 38, 31160),
        item("Alarmă și supraveghere", "Efracție, CCTV", 1, "lot", 18000, 18000),
        item("Internet și infrastructură digitală", "Rețea structurată, Wi-Fi, servere locale", 1, "lot", 12000, 12000),
    ]),
    ("I", "Curte și exterior", 4_219_967, [
        item("Pavare", "Piatră naturală / dale compatibile cu nucleul istoric", 380, "m²", 80, 30400),
        item("Iluminat arhitectural", "Fațadă + curte", 1, "lot", 34000, 34000),
        item("Mobilier urban", "Bănci, coșuri, suporturi bicicletă", 1, "lot", 18000, 18000),
        item("Vegetație", "Arbori/arbuști, sol", 1, "lot", 9000, 9000),
        item("Drenaj", "Colectare ape pluviale", 380, "m²", 28, 10640),
        item("Acces pietonal și accesibilitate PMR", "Rampă, platformă de ridicare, pavaj tactil", 1, "lot", 38000, 38000),
        item("Panouri informative", "Panouri istorice + QR", 1, "lot", 9000, 9000),
    ]),
    ("J", "Digitalizare și Temeliile Arhivate", 2_577_330, [
        item("Scanare 3D (înainte/în timpul/după)", "3 campanii de scanare pentru arhivă", 1, "lot", 11000, 11000),
        item("Model digital al clădirii (HBIM)", "Model informațional pentru patrimoniu", 1, "lot", 24000, 24000),
        item("Reconstrucție virtuală înainte–prezent–viitor", "Randări și animație", 1, "lot", 16000, 16000),
        item("Integrare în harta Temeliile Arhivate", "Fișă clădire, straturi temporale", 1, "lot", 6500, 6500),
        item("Fotografiere profesională", "Foto-documentare pe etape", 1, "lot", 6000, 6000),
        item("Arhivă digitală", "Stocare, metadate, backup 10 ani", 1, "lot", 4500, 4500),
        item("Producerea materialelor istorice", "Texte, scanări documente, conținut vizitatori", 1, "lot", 7000, 7000),
        item("QR code pentru vizitatori", "Sistem QR + conținut multilingv", 1, "lot", 1500, 1500),
        item("Prezentare web și panou transparență", "Pagina clădirii, dashboard financiar", 1, "lot", 8000, 8000),
        item("Experiență AR/VR", "Aplicație AR în curte / VR în interior", 1, "lot", 22000, 22000),
    ]),
    ("K", "Management", 5_416_023, [
        item("Project manager", "24 luni, normă întreagă", 24, "lună", 2000, 48000),
        item("Arhitect (supraveghere de autor)", "Vizite de șantier + consultanță", 1, "lot", 25000, 25000),
        item("Inginer structurist", "Supraveghere consolidări", 1, "lot", 14000, 14000),
        item("Specialist restaurator (coordonare)", "Coordonare restaurare elemente decorative", 1, "lot", 30000, 30000),
        item("Diriginte de șantier", "Reper: ≈1,1% din lucrări la Avocatul Poporului", 1, "lot", 32000, 32000),
        item("Responsabil financiar", "Normă parțială, 24 luni", 24, "lună", 825, 19800),
        item("Juridic", "Contracte, proprietate, avize", 1, "lot", 12000, 12000),
        item("Contabilitate și audit extern", "Raportare pentru finanțatori", 1, "lot", 15000, 15000),
        item("Marketing și comunicare", "Campanie crowdfunding, lansare, evenimente", 1, "lot", 28000, 28000),
    ]),
    ("L", "Rezervă financiară (18%)", 9_120_195, []),
]

DOCS_REQUIRED = {"L": "decizii comitet"}
BLOCKED = {"L"}

TARGET = mdl(59_787_943)

SCENARIOS = [
    {"key": "minimal", "label": "Restaurare minimă", "recommended": False, "amount": mdl(11_781_982),
     "description": "Expertiză, releveu, studii, proiect de conservare, securizare, schele, protecții, închidere acoperiș, fisuri, curățare fațadă (fără finisaje/instalații). Doar oprește degradarea."},
    {"key": "complete", "label": "Restaurare completă", "recommended": True, "amount": mdl(59_787_943),
     "description": "Deviz A–L, integral. Varianta de bază recomandată."},
    {"key": "revitalization", "label": "Restaurare + revitalizare", "recommended": False, "amount": mdl(71_014_008),
     "description": "Scenariul complet + mansardă amenajată, muzeografie, cafenea, sală evenimente, magazin, lift interior, branding, instalații suplimentare (Anexa M)."},
]

ADJUSTMENTS = [
    {"key": "overhead", "label": "Regie, organizare de șantier și profit antreprenor", "percent": 17, "amount": mdl(4_721_967)},
    {"key": "reserve", "label": "Rezervă financiară", "percent": 18, "amount": mdl(7_600_162)},
    {"key": "vat", "label": "TVA", "percent": 20, "amount": mdl(9_964_657)},
]

FUNDING_SOURCES = [
    {"name": "Proprietar / investitor / partener strategic", "type": "owner", "planned_amount": mdl(20_166_064),
     "conditions": "Acord juridic (donație cu sarcină, asociere, superficie); condiție prealabilă a proiectului. Cea mai mare și cea mai incertă parte."},
    {"name": "Fondul Național al Culturii (co-finanțare publică)", "type": "public", "planned_amount": mdl(8_968_192),
     "conditions": "Din aprilie 2025 pot accesa și persoane private pentru restaurare și digitalizare; contribuția se stabilește prin hotărâre de Guvern."},
    {"name": "Granturi internaționale", "type": "grants", "planned_amount": mdl(11_091_795),
     "conditions": "Creative Europe, Delegația UE, ambasade, fundații de patrimoniu. Nu am verificat un apel activ."},
    {"name": "Sponsorizări corporative", "type": "sponsors", "planned_amount": mdl(9_075_105),
     "conditions": "Bănci, telecom, companii de construcții și CSR; deductibile până la 5% doar prin organizații necomerciale."},
    {"name": "Crowdfunding Temeliile Arhivate", "type": "crowdfunding", "planned_amount": mdl(2_420_028),
     "conditions": "Ținta ambițioasă (≈13.000 donatori). Rol de validare publică și transparență."},
    {"name": "Donații private majore / mecenat", "type": "donors", "planned_amount": mdl(2_420_028), "conditions": ""},
    {"name": "Contribuții în materiale și servicii", "type": "in_kind", "planned_amount": mdl(5_646_732), "conditions": ""},
]

DONATION_TIERS = [
    {"amount": mdl(50), "equivalent": "≈ 0,01 m² din restaurarea integrală a fațadei"},
    {"amount": mdl(100), "equivalent": "≈ 1% dintr-un element ornamental reconstituit"},
    {"amount": mdl(250), "equivalent": "≈ 1% dintr-o fereastră istorică restaurată"},
    {"amount": mdl(500), "equivalent": "≈ 0,07 m² de acoperiș restaurat"},
    {"amount": mdl(1_000), "equivalent": "contribuție la restaurarea elementelor decorative (≈ 2 elemente ornamentale)"},
    {"amount": mdl(5_000), "equivalent": "contribuție la restaurarea unei uși sau ferestre istorice, plus nume în lista donatorilor"},
]

# order, name, start month, end month, budget MDL, activities
PHASES = [
    (1, "Cercetare și expertiză", 1, 3, 1_256_479, "Expertiză, releveu, scanare, studii, analize"),
    (2, "Proiectare", 3, 7, 2_202_225, "Proiecte, deviz, consultări CNMI"),
    (3, "Autorizare", 6, 9, 217_803, "Avize CNMI, autorizație de construire"),
    (4, "Stabilizare", 9, 10, 1_987_666, "Securizare, schele, protecții, acoperire provizorie"),
    (5, "Consolidare", 10, 15, 10_895_920, "Fundație, pereți, planșee, antiseismic, acoperiș"),
    (6, "Restaurarea exteriorului", 14, 19, 5_968_377, "Fațadă, ornamente, tâmplărie"),
    (7, "Restaurarea interiorului", 17, 21, 7_159_278, "Tencuieli, pardoseli, tavane, stucaturi, scări"),
    (8, "Instalații", 16, 21, 8_766_682, "Electric, termic, ventilație, PSI, securitate"),
    (9, "Amenajarea curții", 21, 23, 4_219_967, "Pavaj, iluminat, accesibilitate, panouri"),
    (10, "Digitalizare", 1, 24, 2_577_330, "Scanări, model digital, hartă, AR/VR, arhivă"),
    (11, "Recepția lucrărilor", 22, 23, 0, "Recepție la terminare, corecții (din management)"),
    (12, "Deschiderea clădirii", 24, 24, 0, "Lansare publică (marketing din management)"),
]

# name, probability %, impact EUR, mitigation, reserve EUR
RISKS = [
    ("Degradări structurale descoperite la deschiderea zidăriei", 60, 180_000, "Expertiză și sondaje înainte de proiect; consolidare etapizată", 108_000),
    ("Creșterea prețului materialelor/manoperei", 55, 110_000, "Clauze de ajustare, achiziții anticipate de var, piatră, lemn", 60_500),
    ("Lucrări arheologice (curte, fundații, nucleu istoric)", 35, 45_000, "Supraveghere arheologică, buget dedicat", 15_750),
    ("Elemente istorice ascunse (picturi, stucaturi)", 40, 40_000, "Sondaje stratigrafice; restaurator pe șantier", 16_000),
    ("Probleme de fundație și umiditate capilară", 45, 90_000, "Geotehnic timpuriu; drenaj; injecții compatibile", 40_500),
    ("Întârzieri la autorizare/execuție", 50, 70_000, "Planificare realistă; reutilizarea proiectului existent dacă este valid", 35_000),
    ("Curs valutar și materiale din import", 40, 50_000, "Contracte în MDL unde se poate; achiziții etapizate", 20_000),
    ("Lipsa materialelor compatibile/meșterilor", 35, 40_000, "Pre-calificare; instruire; import din România", 14_000),
    ("Necesitatea specialiștilor internaționali", 30, 35_000, "Consultanță la distanță; schimb cu INP România/alți experți", 10_500),
    ("Finanțare insuficientă sau decalaj de cash-flow", 50, 60_000, "Nu se începe fără 50% angajat; credit-punte; etapizare", 30_000),
    ("Acord cu proprietarul și drepturi asupra imobilului", 25, 40_000, "Contract juridic înainte de campanie; drepturi pe termen lung", 10_000),
    ("Vandalism/incendiu în perioada de așteptare", 20, 60_000, "Securizare imediată, pază, asigurare", 12_000),
    ("Neconformități cu CNMI, reproiectare", 35, 30_000, "Consultări timpurii cu CNMI și AIRM", 10_500),
]

SOURCES = [
    ("S1", "Vila lui Nazarov – Chișinău Vizitează", "https://visit.chisinau.md/en/obiective_turistice/vila-lui-nazarov/"),
    ("S2", "Monumente istorice de categorie națională, Chișinău", "https://cultura.chisinau.md/wp-content/uploads/2024/05/Monumente-istorice-de-categorie-nationala.pdf"),
    ("S3", "Decizii CNMI, ședința 21 din 24.11.2023", "https://mc.gov.md/sites/default/files/decizii_cnmi_-_sedinta_cnmi_21_din_24.11.2023-site.pdf"),
    ("S4", "Decizii CNMI, ședința 18 din 14.11.2024", "https://mc.gov.md/sites/default/files/decizii-_sedinta_cnmi_18_din_14.112024_.pdf"),
    ("S5", "Calendar 2025 – 125 ani de la atestarea conacului", "https://chisinauorasulmeu.com/wp-content/uploads/2025/02/calendar-2025-2.pdf"),
    ("S6", "BNM – curs oficial (24.09.2026: 20,1669 MDL/EUR)", "https://bnm.md/print/node/15706"),
    ("S7", "Avocatul Poporului – grafic de execuție", "https://storage.mtender.gov.md/get/f2309160-121e-42bd-8b6e-9ea119585652-1743410444495"),
    ("S8", "PRO EX 2005 SRL – declarație lucrări", "https://storage.mtender.gov.md/get/09c43e1b-2c0c-40db-a293-038bf32ea313-1780565214406"),
    ("S9", "PNUD/UE – Circul Chișinău (>11 mil. EUR)", "https://www.undp.org/ro/node/353141"),
    ("S10", "Decizii CNMI, ședința 9 din 03.06.2022", "https://mc.gov.md/sites/default/files/decizii_-_sedinta_cnmi_09_din_03.06.2022.pdf"),
    ("S11", "Fondul Național al Culturii – monumente (aprilie 2025)", "https://gov.md/ro/comunicate-de-presa/guvernul-sporeste-protectia-monumentelor-lucrarile-de-restaurare-monumentelor"),
    ("S12", "Moldova aderă la Creative Europe (ianuarie 2026)", "https://culture.ec.europa.eu/node/3845"),
    ("S19", "Sponsorizare – deducere până la 5% (Cod fiscal art. 36)", "https://monitorul.fisc.md/questions/1-291376-intrebare-si-raspuns-analogic-se-regaseste-la-nr-291372.html"),
    ("S20", "Proces-verbal 03.06.2026 – credit fiscal donații", "https://particip.gov.md/ru/preview_attachment/34640"),
    ("S21", "Avocatul Poporului – anunț lucrări și suprafață imobil", "https://storage.mtender.gov.md/get/7d44d5e7-8152-45b1-8fb3-d21d7a0aa2ae-1740141353923"),
]

DISCLAIMER = (
    "Nu există încă expertiză tehnică, releveu sau deviz public pentru imobil. Toate cifrele sunt "
    "estimări preliminare (clasa de precizie: studiu de prefezabilitate, ±25–30%). Imobilul este în "
    "proprietate privată; proiectul este realizabil doar cu acordul proprietarului."
)

FACTS = {
    "area_built_m2": 820,
    "area_basis": "assumption",
    "yard_m2": 380,
    "protection": "Monument nr. 247 în Registrul monumentelor RM ocrotite de stat; parte a Nucleului Istoric al Chișinăului (nr. 308)",
    "ownership": "Privată",
    "cadastral_number": "0100419.047.01",
    "current_condition": "Stare avansată de degradare: tencuială căzută, cărămidă expusă, vegetație pe fațadă, acoperiș degradat",
    "elements_to_conserve": [
        "Cochiliile ferestrelor", "Serliana de la intrare", "Cornișele și ancadramentele",
        "Cărămida aparentă", "Volumul cu mansardă", "Scara și tâmplăria originală",
        "Eventuale stucaturi și picturi interioare",
    ],
}
