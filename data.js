// ============================================================
// IGNITY Service Provider Directory — Data & Config
// ============================================================
// To connect your Google Sheet:
//   1. Open your Google Sheet
//   2. File → Share → Publish to web → Sheet 1 → CSV → Publish
//   3. Copy the generated URL
//   4. Replace the URL below with your new URL
// ============================================================

const GOOGLE_SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSIWEYVTp8S7NF3d9y26wKO14uMxc5EF8z5ABov0Zm3x9uSsNfmm2ZVjHyemqwvTQVmCOHxGXuov-3w/pub?gid=0&single=true&output=csv";

// ============================================================
// FALLBACK DATA — used if the Google Sheet fetch fails
// ============================================================

const PROVIDERS_DATA = [
  // COMMUNICATION
  { categorie: "Communication", service: "Branding", prestataire: "Elev8", note: "A", references: "Xavier Degraux", contact_interne: "Marko", contact_externe: "Carole Haine — carole@elev8.be" },
  { categorie: "Communication", service: "Branding", prestataire: "Pictus Consulting", note: "A", references: "IGNITY", contact_interne: "Marko", contact_externe: "Emilie Colleye — emilie.colleye@pictusconsulting.be" },
  { categorie: "Communication", service: "Graphisme, site web, branding", prestataire: "BBRNN", note: "A", references: "", contact_interne: "Marko", contact_externe: "Nicolas Bebronne" },
  { categorie: "Communication", service: "Messaging", prestataire: "Thierry Gieseler", note: "A", references: "Wallifornia Music Tech", contact_interne: "Marko", contact_externe: "thierry@thierrygieseler.com" },
  { categorie: "Communication", service: "Presse", prestataire: "Gosselin & De Walque", note: "A", references: "IGNITY", contact_interne: "Marko", contact_externe: "Florence Neirinckx" },
  { categorie: "Communication", service: "Réseaux sociaux", prestataire: "Xavier Degraux", note: "A", references: "WE", contact_interne: "Marko", contact_externe: "xavier@degraux.be" },
  { categorie: "Communication", service: "Réseaux sociaux", prestataire: "La Super Growth Boite", note: "A", references: "", contact_interne: "Marko", contact_externe: "Fabian Delhaxhe — fabian@lasupergrowthboite.com" },
  { categorie: "Communication", service: "Site web", prestataire: "Unblur Studio", note: "B", references: "IGNITY (David pas convaincu)", contact_interne: "Marko", contact_externe: "Jeremy Bellemans — jeremy@unblur.studio — +32 496 82 61 55" },
  { categorie: "Communication", service: "Vidéos, réseaux sociaux", prestataire: "Coco Bolo", note: "A", references: "IGNITY", contact_interne: "Marko", contact_externe: "Alixe Vuylsteke — alixe@coco-bolo.com" },
  { categorie: "Communication", service: "Stratégie com et exécution", prestataire: "Advertype", note: "A", references: "", contact_interne: "Igor", contact_externe: "Florence Luycx" },
  // FINANCE
  { categorie: "Finance", service: "Assurances", prestataire: "Jorssen & Associés", note: "A", references: "", contact_interne: "", contact_externe: "David Jorssen — david@jorssen-associes.be — +32 495 21 43 42" },
  { categorie: "Finance", service: "Assurances", prestataire: "Allia", note: "A", references: "Couvertures complexes et internationales", contact_interne: "David", contact_externe: "Yves Bril — Yves.Bril@allia.be — +32 476 45 08 45" },
  { categorie: "Finance", service: "Assurances", prestataire: "Yves Pechard", note: "A", references: "Très bon généraliste pour l'entreprise", contact_interne: "David", contact_externe: "" },
  { categorie: "Finance", service: "Banque", prestataire: "BNP Paribas Fortis Beaufays", note: "A", references: "Henrik Pizzio", contact_interne: "Fabrizio", contact_externe: "Sébastien François — sebastien.francois@bnpparibasfortis.com — +32 473 12 81 63" },
  { categorie: "Finance", service: "Banque (Liège)", prestataire: "Belfius Liège Cité Ardente", note: "A", references: "", contact_interne: "David", contact_externe: "Sébastien Jacques — sebastien.jacques@mandat.belfius.be — +32 473 83 34 17" },
  { categorie: "Finance", service: "Banque (Liège)", prestataire: "BNP Paribas Fortis Liège", note: "A", references: "", contact_interne: "David", contact_externe: "Catherine Jason — catherine.jason@bnpparibasfortis.com — +32 478 88 55 73" },
  { categorie: "Finance", service: "Comptabilité (Bruxelles)", prestataire: "Beyond Counsel and Strategy", note: "A", references: "Phileole", contact_interne: "Vincent", contact_externe: "Kilian de Meur — bcs.srl@outlook.com — +32 485 02 26 54" },
  { categorie: "Finance", service: "Comptabilité (Chimay, MSG)", prestataire: "Hop Business", note: "A", references: "", contact_interne: "Vincent", contact_externe: "Deborah Lepage — deborah@hop.business — +32 477 65 29 66" },
  { categorie: "Finance", service: "Comptabilité (Liège)", prestataire: "Financial Way", note: "A", references: "Livedrop", contact_interne: "Fabrizio", contact_externe: "Christophe Mathieu — cmathieu@financialway.be — +32 476 73 33 07" },
  { categorie: "Finance", service: "Comptabilité (Liège)", prestataire: "Verdin et Associés", note: "A", references: "", contact_interne: "David", contact_externe: "" },
  { categorie: "Finance", service: "Comptabilité (Liège)", prestataire: "Jacques et Associés", note: "A", references: "", contact_interne: "David, Pascal", contact_externe: "https://www.jacques-associes.be" },
  { categorie: "Finance", service: "Comptabilité (LLN)", prestataire: "Argafin/Argaccount", note: "A", references: "", contact_interne: "Vincent", contact_externe: "Arnaud Navez — arn@argafin.com — +32 474 984 611" },
  { categorie: "Finance", service: "Expert Comptable", prestataire: "MY Experts", note: "A", references: "", contact_interne: "Fabrizio", contact_externe: "Maxime Lamesch — +32 496 31 88 44" },
  { categorie: "Finance", service: "Gestion, valorisation, transmission", prestataire: "Gallys", note: "A", references: "", contact_interne: "Pascal", contact_externe: "Laurent Dasnois — laurent.dasnois@gallys.be" },
  { categorie: "Finance", service: "Plan financier", prestataire: "Argafin/Argaccount", note: "A", references: "", contact_interne: "Vincent", contact_externe: "Arnaud Navez — arn@argafin.com — +32 474 984 611" },
  { categorie: "Finance", service: "Réviseur (Liège)", prestataire: "BDO", note: "A", references: "", contact_interne: "David", contact_externe: "https://www.bdo.be/fr-be/bureaux/battice" },
  { categorie: "Finance", service: "Réviseur (Liège)", prestataire: "3R, Leboutte & Co", note: "A", references: "", contact_interne: "Fabrizio", contact_externe: "s.rahier@3rco.be — +32 478 54 74 19" },
  // FINANCEMENT EU
  { categorie: "Financement EU", service: "EIC principalement", prestataire: "LIRA", note: "A", references: "", contact_interne: "Angélique", contact_externe: "Emmanuelle Angione" },
  { categorie: "Financement EU", service: "EIC principalement", prestataire: "ZAZ Ventures", note: "A", references: "CM4Cure", contact_interne: "Angélique", contact_externe: "Susana Oliveira — susana.oliveira@zazventures.com" },
  { categorie: "Financement EU", service: "EIC principalement", prestataire: "Inspiralia", note: "A", references: "", contact_interne: "David", contact_externe: "inspiralia.com" },
  { categorie: "Financement EU", service: "Horizon, EIC, Interreg", prestataire: "Moore", note: "A", references: "Pulso, ExeVir", contact_interne: "Angélique", contact_externe: "Kelly-Jane" },
  { categorie: "Financement EU", service: "Interreg", prestataire: "ItineraConsult", note: "B", references: "CNP Saint Martin", contact_interne: "Angélique", contact_externe: "Manoëlle Joos — manoelle@itineraconsult.be — +32 477 44 34 39" },
  // HR
  { categorie: "HR", service: "Animation d'équipe", prestataire: "Convidencia", note: "A", references: "StarTech", contact_interne: "Estelle", contact_externe: "Michel Duchateau — +32 491 50 70 90" },
  { categorie: "HR", service: "Animation d'équipe (agilité)", prestataire: "Pyxis", note: "A", references: "", contact_interne: "Estelle", contact_externe: "Norman Deschauwer — +32 488 04 96 27" },
  { categorie: "HR", service: "Animation d'équipe (gestion de projet)", prestataire: "Erudis", note: "A", references: "Botronics", contact_interne: "Estelle", contact_externe: "Didier Degreef — +32 473 33 51 06" },
  { categorie: "HR", service: "Animation d'équipe (valeurs)", prestataire: "ID Solution", note: "A", references: "IGNITY", contact_interne: "Estelle", contact_externe: "Eric Lardinois & Aline" },
  { categorie: "HR", service: "Payroll", prestataire: "GORH", note: "A", references: "Retours indirects positifs", contact_interne: "Estelle", contact_externe: "Amaury Hausman" },
  { categorie: "HR", service: "Payroll", prestataire: "DynamikHR", note: "A", references: "Phileole", contact_interne: "Estelle", contact_externe: "Bérangère Bernard — berangere.bernard@dynamik.be" },
  { categorie: "HR", service: "Payroll", prestataire: "Securex", note: "B", references: "Meilleur pour +15 FTE", contact_interne: "Estelle", contact_externe: "Bérangère Bernard — +32 10 77 00 78" },
  { categorie: "HR", service: "Payroll et conseil R&D", prestataire: "Co-RH", note: "A", references: "Biocsol, Subalta, Atomnia", contact_interne: "Estelle", contact_externe: "Valerie Coddens — +32 498 16 87 50" },
  { categorie: "HR", service: "Récompenses employés (warrants, ESOP)", prestataire: "Attentia", note: "A", references: "ExeVir", contact_interne: "Estelle", contact_externe: "Adil Ed-Denguir" },
  { categorie: "HR", service: "Récompenses employés (plan cafétaria)", prestataire: "Payflip", note: "A", references: "", contact_interne: "Estelle", contact_externe: "Jeroen Vlaminck — jeroen@payflip.be — +32 483 37 65 86" },
  { categorie: "HR", service: "Récompenses employés (warrants, ESOP)", prestataire: "BlueTrees", note: "A", references: "", contact_interne: "Estelle", contact_externe: "Arnaud Bruyninckx — arnaud.bruyninckx@bluetrees.be — +32 496 10 52 94" },
  { categorie: "HR", service: "Recrutement profils PhD, ingénieurs", prestataire: "Adoc T", note: "A", references: "", contact_interne: "Estelle", contact_externe: "Laurence Theunis — +32 471 02 62 23" },
  { categorie: "HR", service: "Recrutement profils tech, CXO", prestataire: "PlusOne", note: "A", references: "", contact_interne: "Estelle", contact_externe: "Sophie Gravy — +32 496 38 96 32" },
  { categorie: "HR", service: "Recrutement tout profil", prestataire: "Adequatio", note: "A", references: "", contact_interne: "Estelle", contact_externe: "Audrey Remacle — +32 476 98 20 63" },
  // IT TOOLS
  { categorie: "IT tools", service: "CRM", prestataire: "Folk", note: "A", references: "Pulse Foundation", contact_interne: "Marko", contact_externe: "julie@folk-email.com" },
  { categorie: "IT tools", service: "CRM, gestion clients", prestataire: "Hubspot", note: "A", references: "Coperlink Premium", contact_interne: "Laurent", contact_externe: "Stefany Ludeña — sludena@hubspot.com" },
  { categorie: "IT tools", service: "ERP", prestataire: "Odoo", note: "A", references: "", contact_interne: "Jean-Marc", contact_externe: "Cédric Heylen — cedric.heylen@odoo.com" },
  { categorie: "IT tools", service: "ERP", prestataire: "SAP", note: "B", references: "", contact_interne: "Jean-Marc", contact_externe: "François Delmotte — francois.delmotte01@sap.com" },
  { categorie: "IT tools", service: "ERP", prestataire: "Oracle", note: "B", references: "", contact_interne: "Jean-Marc", contact_externe: "Kanika Sambaur — kanika.sambaur@oracle.com" },
  { categorie: "IT tools", service: "Gestion financière", prestataire: "Billit", note: "A", references: "", contact_interne: "Jean-Marc", contact_externe: "Tom Van Gaever — tom@billit.eu" },
  { categorie: "IT tools", service: "Gestion financière", prestataire: "Accountable", note: "A", references: "", contact_interne: "Jean-Marc", contact_externe: "Alexis Eggermont — alexis@accountable.eu" },
  // LEGAL
  { categorie: "Legal", service: "Droit des sociétés et commercial", prestataire: "Deloitte Legal", note: "A", references: "Kando", contact_interne: "Robert", contact_externe: "Alexandre Pasdermadjian — alpasdermadjian@deloitte.com" },
  { categorie: "Legal", service: "Droit commercial (contrats)", prestataire: "Matray", note: "A", references: "", contact_interne: "Pascal", contact_externe: "Thibaut Matray — thibaut.matray@matray.be" },
  { categorie: "Legal", service: "Droit commercial (deals), PI", prestataire: "Janson", note: "A", references: "IGNITY", contact_interne: "Pascal", contact_externe: "Mireille Buydens" },
  { categorie: "Legal", service: "Droit commercial (deals)", prestataire: "Acteo", note: "A", references: "", contact_interne: "David", contact_externe: "Thameur Ellouze — thameur.ellouze@acteo.be" },
  { categorie: "Legal", service: "Droit d'auteur", prestataire: "Lexena", note: "A", references: "", contact_interne: "Laurent", contact_externe: "Jennifer Santos — j.santos@lexena.eu — +32 2 486 09 07" },
  { categorie: "Legal", service: "Droit des sociétés", prestataire: "Mosal", note: "A", references: "Premium", contact_interne: "Pascal", contact_externe: "Roman Aydogdu" },
  { categorie: "Legal", service: "Droit des sociétés", prestataire: "Avroy", note: "A", references: "VentureLab", contact_interne: "Pascal", contact_externe: "Florian Ernotte — florian@avroy.be — +32 4 295 53 35" },
  { categorie: "Legal", service: "Droit des sociétés", prestataire: "Defenso", note: "A", references: "VentureLab", contact_interne: "Igor", contact_externe: "Samuel van Durme" },
  { categorie: "Legal", service: "Droit des sociétés", prestataire: "e2law", note: "A", references: "inMersiv", contact_interne: "Robert", contact_externe: "Quentin de Bournonville — qdebournonville@e2.law" },
  { categorie: "Legal", service: "Faillites", prestataire: "Lexlitis", note: "A", references: "Didier Reynders", contact_interne: "Igor", contact_externe: "André Renette" },
  { categorie: "Legal", service: "Droit social", prestataire: "Yunity", note: "A", references: "IGNITY", contact_interne: "Pascal", contact_externe: "Alexandre Mignon — alexandre.mignon@younity.be — +32 2 880 77 89" },
  { categorie: "Legal", service: "Droit social", prestataire: "Matray", note: "A", references: "IGNITY", contact_interne: "Pascal", contact_externe: "Thibaut Matray — thibaut.matray@matray.be" },
  { categorie: "Legal", service: "Droit social", prestataire: "Unusuyan", note: "A", references: "Prix start-up acceptables (200€/h)", contact_interne: "Estelle", contact_externe: "Davit Unusuyan — +32 486 30 97 27" },
  { categorie: "Legal", service: "Notaire", prestataire: "Néonotaires", note: "A", references: "", contact_interne: "Pascal", contact_externe: "jeanmichel.gauthy@belnot.be" },
  { categorie: "Legal", service: "Notaire", prestataire: "Ryelandt", note: "A", references: "", contact_interne: "Igor", contact_externe: "sonia.ryelandt@belnot.be" },
  { categorie: "Legal", service: "Propriété intellectuelle", prestataire: "Calysta", note: "B", references: "Aquilon, APO-GEE (prix moins transparent)", contact_interne: "Fabrizio/David", contact_externe: "Ludivine Coulon — ludivine.coulon@calysta.eu" },
  { categorie: "Legal", service: "Propriété intellectuelle", prestataire: "Icosa", note: "A", references: "Aquilon (respect délais, prix transparents, réseau international)", contact_interne: "Fabrizio/David", contact_externe: "Caroline de Mareuil-Villette — cdm@icosa.fr" },
  { categorie: "Legal", service: "Propriété intellectuelle", prestataire: "Pecher & Partners", note: "B", references: "Prix compétitifs start-ups", contact_interne: "Fabrizio/David", contact_externe: "Thierry Debled — thierry.debled@pecherandpartners.be" },
  { categorie: "Legal", service: "Propriété intellectuelle", prestataire: "De Clercq & Partners", note: "A", references: "Premium", contact_interne: "Fabrizio", contact_externe: "Lisbeth" },
  { categorie: "Legal", service: "M&A, levée de fonds", prestataire: "Beyond Law Firm", note: "?", references: "AgriCells, Kazidomi", contact_interne: "Marko", contact_externe: "Thomas Daenen — tda@beyond-lawfirm.com — +32 472 561 444" },
  { categorie: "Legal", service: "M&A, levée de fonds", prestataire: "Acteo", note: "A", references: "", contact_interne: "David", contact_externe: "Jean-Luc Wuidard — jean-luc.wuidard@acteo.be — +32 477 466 145" },
  { categorie: "Legal", service: "M&A, levée de fonds", prestataire: "Deloitte", note: "A", references: "Kando", contact_interne: "Robert", contact_externe: "Alexandre Pasdermadjian — alpasdermadjian@deloitte.com" },
  // MARKET
  { categorie: "Market", service: "Consulting, Formations ventes", prestataire: "HIKE UP", note: "B", references: "CRL Booster", contact_interne: "Laurent", contact_externe: "s.archambeau@hike-up.be" },
  { categorie: "Market", service: "Consulting, Formations ventes", prestataire: "Xavierdegraux", note: "A", references: "CRL Booster, APO-GEE", contact_interne: "Laurent", contact_externe: "xavier@degraux.be" },
  { categorie: "Market", service: "Consulting, Formations ventes", prestataire: "Oxymore", note: "A", references: "Très bons retours variés", contact_interne: "Laurent", contact_externe: "xavier.teichmann@oxymorecompany.com" },
  { categorie: "Market", service: "Consulting, Formations ventes, audit", prestataire: "MindYour Business", note: "A", references: "CRL Booster", contact_interne: "Laurent", contact_externe: "david@keepgrowing.fr" },
  { categorie: "Market", service: "Consulting, Formations ventes", prestataire: "Wave4Growth", note: "A", references: "Nomics, Radiomics, Dermatoo + CRL Booster", contact_interne: "David", contact_externe: "Yves Blandiaux — yves@wave4growth.com — +32 478 681 122" },
  { categorie: "Market", service: "Etudes de marché", prestataire: "EKLO", note: "A", references: "Processus de sélection IGNITY", contact_interne: "Pascal", contact_externe: "Xavier Mouvet" },
  { categorie: "Market", service: "Etudes de marché (life sciences, défense)", prestataire: "Alcimed", note: "A", references: "IGNITY", contact_interne: "Pascal", contact_externe: "Diane Deville — Diane.DEVILLE@alcimed.com" },
  { categorie: "Market", service: "Etudes de marché, BD international", prestataire: "Beyon Consulting", note: "A", references: "Cylix, Exo Biologics, Xpress", contact_interne: "David", contact_externe: "Muriel Ancion — +32 478 95 05 06" },
  { categorie: "Market", service: "Etudes de marché quantitatives", prestataire: "IntoTheMinds", note: "A", references: "IGNITY", contact_interne: "Pascal", contact_externe: "Pierre-Nicolas Schwab — pn@intotheminds.com" },
  { categorie: "Market", service: "Formations ventes", prestataire: "Pyrus", note: "A", references: "CRL Booster", contact_interne: "Laurent", contact_externe: "info@pyrus-training.be" },
  { categorie: "Market", service: "Formations ventes, Copywriting", prestataire: "Guilbert", note: "A", references: "CRL Booster", contact_interne: "Laurent", contact_externe: "pierre.guilbert@patios.be" },
  { categorie: "Market", service: "Go2market Life sciences", prestataire: "Sales Attitude", note: "A", references: "Abscint, Radiomics, Fertiga", contact_interne: "Angélique", contact_externe: "Clémence Denis Beslin" },
  // REGULATORY
  { categorie: "Regulatory", service: "Certifications ISO", prestataire: "Qsquare", note: "A", references: "", contact_interne: "Laurent", contact_externe: "Frédéric Wilkem" },
  { categorie: "Regulatory", service: "Certifications ISO", prestataire: "Approach", note: "A", references: "", contact_interne: "Laurent", contact_externe: "Laurent Deheyer" },
  { categorie: "Regulatory", service: "Consultant qualité", prestataire: "Act & Go Quality", note: "A", references: "IGNITY", contact_interne: "Fabrizio", contact_externe: "Barbara Campo" },
  { categorie: "Regulatory", service: "MDR", prestataire: "Covartim", note: "B", references: "Qualité variable (privilégier seniors)", contact_interne: "Fabrizio", contact_externe: "Kyun Thibaut — kthibaut@covartim.com" },
  { categorie: "Regulatory", service: "MDR", prestataire: "Qserve", note: "A", references: "Premium", contact_interne: "Fabrizio", contact_externe: "Bernard" },
  { categorie: "Regulatory", service: "MDR - SaaS as MD", prestataire: "Sparta Care", note: "A", references: "", contact_interne: "Fabrizio", contact_externe: "Elisa Negra" },
  { categorie: "Regulatory", service: "MDR Consultance", prestataire: "Qualix Belgium", note: "A", references: "", contact_interne: "Fabrizio", contact_externe: "Ruth Beckers — ruth.beckers@qualix.be" },
  { categorie: "Regulatory", service: "Qualité, certifications ISO", prestataire: "Elea Conseil", note: "A", references: "TRL Booster ISO. 9001-14001-45001-27001 RGPD", contact_interne: "Laurent", contact_externe: "Florence Lacrosse — florence.lacrosse@eleaconseil.eu — +32 477 77 42 42" },
  // TECHNOLOGIQUE
  { categorie: "Technologique", service: "Design et électronique (TRL4-9)", prestataire: "Dekimo", note: "?", references: "Veoware, Dalemans, Sailsense, NCS", contact_interne: "Vincent", contact_externe: "Didier Miller — +32 471 52 34 10" },
  { categorie: "Technologique", service: "Design et électronique, mécanique (TRL4-7)", prestataire: "Quimesis", note: "B", references: "Bon retours, suivi strict nécessaire", contact_interne: "Vincent", contact_externe: "Cedric Eloy — cedric@quimesis.be" },
  { categorie: "Technologique", service: "Design et mécanique (TRL1-7)", prestataire: "Futurewave", note: "B", references: "Bon retours, suivi strict nécessaire", contact_interne: "Vincent", contact_externe: "Cédric De Bellefroid — cedric@futurewave.design" },
  { categorie: "Technologique", service: "Electronique (TRL3-6)", prestataire: "Multitel", note: "B", references: "", contact_interne: "Robert", contact_externe: "Anne-Sophie Bridoux — bridoux@multitel.be" },
  { categorie: "Technologique", service: "Electronique (TRL4-9)", prestataire: "ATLR Engineering", note: "B", references: "", contact_interne: "Robert", contact_externe: "Maxime Pepi — mpepi@atlr-engineering.com" },
  { categorie: "Technologique", service: "Electronique (TRL4-9)", prestataire: "Altaneos", note: "A", references: "", contact_interne: "Robert, David", contact_externe: "Christophe Niclaes — cniclaes@altaneos.com" },
  { categorie: "Technologique", service: "Electronique (TRL7-9)", prestataire: "Thelis", note: "A", references: "", contact_interne: "Robert", contact_externe: "Frederic Peters" },
  { categorie: "Technologique", service: "IA (document processing)", prestataire: "Skwiz", note: "A", references: "", contact_interne: "Robert", contact_externe: "Kevin Françoisse — kevin@skwiz.ai" },
  { categorie: "Technologique", service: "IA (LLM)", prestataire: "Sagacify", note: "A", references: "", contact_interne: "Robert", contact_externe: "Arnaud De Decker — arnaud@sagacify.com" },
  { categorie: "Technologique", service: "IA (machine learning, LLM)", prestataire: "B12 Consulting", note: "A", references: "", contact_interne: "Robert", contact_externe: "Caroline Vandenplas — caroline.vandenplas@b12-consulting.com" },
  { categorie: "Technologique", service: "IA/IT (généraliste)", prestataire: "Euranova", note: "A", references: "Admin IGNITY", contact_interne: "Robert", contact_externe: "Eric Delacroix" },
  { categorie: "Technologique", service: "IT (TRL3-6)", prestataire: "CETIC", note: "B", references: "", contact_interne: "Robert", contact_externe: "Damien Hubaux — damien.hubaux@cetic.be" },
  { categorie: "Technologique", service: "Laboratoires de tests (Climatique)", prestataire: "Eliosys", note: "A", references: "IGNITY Lien", contact_interne: "Vincent", contact_externe: "Julien Thiry" },
  { categorie: "Technologique", service: "Mécatronique (TRL4-9)", prestataire: "Cilyx", note: "A", references: "", contact_interne: "Robert", contact_externe: "Gregory Reischinlg" },
  { categorie: "Technologique", service: "Microfabrication (TRL3-6)", prestataire: "Sirris", note: "B", references: "", contact_interne: "Robert", contact_externe: "Olivier Gramaccia — olivier.gramaccia@sirris.be" },
  { categorie: "Technologique", service: "Optomécanique (TRL3-9)", prestataire: "Lambda X", note: "A", references: "", contact_interne: "Vincent", contact_externe: "Olivier Dupont" },
  { categorie: "Technologique", service: "Production mécanique (TRL1-7)", prestataire: "Corematic Europe", note: "A", references: "", contact_interne: "Vincent", contact_externe: "Quentin Rafray" },
  { categorie: "Technologique", service: "Production mécanique (TRL6-9)", prestataire: "De Simone", note: "A", references: "", contact_interne: "Vincent", contact_externe: "Frederic Sente" },
  { categorie: "Technologique", service: "Design et électronique, mécanique (TRL3-7)", prestataire: "Alteris Technologies", note: "A", references: "", contact_interne: "Robert", contact_externe: "Hugues Libotte" },
];
