export type SeoServicePageConfig = {
  path: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  category: "funding" | "admin";
  parent: { label: string; href: string };
  contactService: "fonduri-europene" | "servicii-administrative" | "secretariat" | "documente" | "infiintare-firma" | "infiintare-pfa" | "infiintare-srl";
  serviceType: string[];
  audienceTitle: string;
  audienceIntro: string;
  audience: string[];
  benefitsTitle: string;
  benefits: Array<{ title: string; text: string }>;
  processTitle: string;
  steps: Array<{ title: string; text: string }>;
  faq: ReadonlyArray<readonly [string, string]>;
  related: Array<{ href: string; label: string; text: string }>;
};

export const seoServicePages = {
  consulting: {
    path: "/consultanta-fonduri-europene",
    title: "Consultanță fonduri europene",
    metaDescription: "Consultanță pentru fonduri europene: analiză de eligibilitate, documentație, depunere și sprijin în implementare pentru firme și ONG-uri.",
    eyebrow: "Consultanță specializată",
    h1: "Consultanță fonduri europene, de la eligibilitate la implementare",
    intro: "Verificăm programul, solicitantul și investiția, apoi stabilim documentele, bugetul și responsabilitățile necesare pentru fiecare etapă.",
    category: "funding",
    parent: { label: "Fonduri europene", href: "/fonduri-europene" },
    contactService: "fonduri-europene",
    serviceType: ["Consultanță fonduri europene", "Analiză eligibilitate", "Implementare proiect"],
    audienceTitle: "Când este utilă consultanța",
    audienceIntro: "Serviciul este util când există o investiție concretă, dar programul, eligibilitatea sau documentele trebuie clarificate înainte de depunere.",
    audience: [
      "Ai definit investiția, dar nu știi ce program se potrivește.",
      "Ai identificat un apel și vrei o verificare independentă a eligibilității.",
      "Ai nevoie de structură pentru cerere, buget și anexele obligatorii.",
      "Ai obținut finanțarea și trebuie să urmărești implementarea și documentele."
    ],
    benefitsTitle: "Ce primești în proces",
    benefits: [
      { title: "Decizie argumentată", text: "Clarificăm criteriile eliminatorii, punctajul și riscurile înainte de a investi timp în dosar." },
      { title: "Documentație coerentă", text: "Corelăm obiectivele, activitățile, rezultatele, calendarul și bugetul proiectului." },
      { title: "Sprijin în implementare", text: "După aprobarea proiectului, urmărim obligațiile, documentele și etapele asumate prin serviciul contractat." }
    ],
    processTitle: "Etapele serviciului de consultanță",
    steps: [
      { title: "Analiză inițială", text: "Verificăm solicitantul, investiția, locația, codurile CAEN și capacitatea de cofinanțare." },
      { title: "Planul proiectului", text: "Definim documentele, responsabilitățile, calendarul și informațiile care lipsesc." },
      { title: "Pregătire și depunere", text: "Construim cererea și anexele, apoi gestionăm clarificările din etapa de evaluare." },
      { title: "Implementare contractată", text: "Organizăm urmărirea activităților, indicatorilor și documentelor justificative incluse în serviciu." }
    ],
    faq: [
      ["Poate fi garantată aprobarea proiectului?", "Nu. Decizia aparține autorității finanțatoare. Consultanța reduce erorile evitabile și clarifică riscurile înainte de depunere."],
      ["Pot cere o analiză dacă nu am toate documentele?", "Da. Pentru început sunt suficiente informațiile despre solicitant, investiție, locație și bugetul estimat."],
      ["Serviciul include implementarea?", "Da. Pentru proiectele aprobate, continuăm cu urmărirea implementării în limitele responsabilităților stabilite clar prin contract."]
    ],
    related: [
      { href: "/fonduri-europene-pentru-firme", label: "Fonduri europene pentru firme", text: "Condiții și pregătire pentru investiții realizate de companii." },
      { href: "/fonduri-europene-pentru-ong", label: "Fonduri europene pentru ONG", text: "Proiecte cu obiective sociale, educaționale sau comunitare." },
      { href: "/fonduri-europene#fonduri-active", label: "Oportunități de finanțare", text: "Vezi tipurile de apeluri pe care le urmărim și cum poți cere o verificare." }
    ]
  },
  companies: {
    path: "/fonduri-europene-pentru-firme",
    title: "Fonduri europene pentru firme",
    metaDescription: "Fonduri europene pentru firme: verificarea eligibilității, bugetului și investiției, pregătirea cererii și sprijin în implementare.",
    eyebrow: "Finanțare pentru companii",
    h1: "Fonduri europene pentru firme cu un plan concret de investiții",
    intro: "Verificăm potrivirea dintre firmă, investiție și program, inclusiv cofinanțarea și obligațiile care continuă după aprobare.",
    category: "funding",
    parent: { label: "Fonduri europene", href: "/fonduri-europene" },
    contactService: "fonduri-europene",
    serviceType: ["Fonduri europene pentru firme", "Investiții IMM", "Digitalizare"],
    audienceTitle: "Ce verificăm pentru o firmă",
    audienceIntro: "Eligibilitatea depinde de program, regiune, dimensiunea întreprinderii, situația financiară și tipul cheltuielilor propuse.",
    audience: [
      "Vechimea, codurile CAEN și situația financiară a companiei.",
      "Locația investiției și condițiile regionale ale apelului.",
      "Capacitatea de cofinanțare și susținerea fluxului de numerar.",
      "Încadrarea echipamentelor, lucrărilor și serviciilor în cheltuieli eligibile."
    ],
    benefitsTitle: "O investiție pregătită pentru evaluare și implementare",
    benefits: [
      { title: "Buget realist", text: "Separăm cheltuielile eligibile de costurile care trebuie susținute din surse proprii." },
      { title: "Obiective măsurabile", text: "Legăm investiția de indicatori, rezultate și capacitatea operațională a firmei." },
      { title: "Documente urmărite", text: "Construim o listă clară de documente, termene și responsabilități." }
    ],
    processTitle: "De la planul firmei la cererea de finanțare",
    steps: [
      { title: "Profilul firmei", text: "Verificăm datele juridice, financiare și activitățile eligibile." },
      { title: "Structura investiției", text: "Definim echipamentele, lucrările, serviciile și sursele de finanțare." },
      { title: "Cererea de finanțare", text: "Corelăm planul, bugetul, indicatorii și anexele." },
      { title: "Pregătirea implementării", text: "Stabilim de la început obligațiile care vor continua după contractare." }
    ],
    faq: [
      ["Orice firmă poate accesa fonduri europene?", "Nu. Fiecare apel are condiții proprii privind vechimea, activitatea, regiunea, dimensiunea și situația financiară."],
      ["Este obligatorie cofinanțarea?", "Multe programe solicită contribuție proprie și capacitatea de a susține temporar anumite cheltuieli. Procentul diferă de la un apel la altul."],
      ["Pot cumpăra orice echipament?", "Doar cheltuielile prevăzute de program și justificate prin proiect pot fi eligibile."]
    ],
    related: [
      { href: "/consultanta-fonduri-europene", label: "Procesul de consultanță", text: "Vezi etapele de la eligibilitate la implementare." },
      { href: "/fonduri-europene-pentru-startup", label: "Fonduri pentru startup", text: "Cerințe specifice afacerilor aflate la început." },
      { href: "/contact?service=fonduri-europene", label: "Solicită verificarea proiectului", text: "Trimite investiția, locația și programul care te interesează." }
    ]
  },
  ngo: {
    path: "/fonduri-europene-pentru-ong",
    title: "Fonduri europene pentru ONG",
    metaDescription: "Consultanță pentru ONG-uri care pregătesc proiecte europene sociale, educaționale sau comunitare: eligibilitate, buget, parteneriate și implementare.",
    eyebrow: "Finanțare pentru sectorul nonprofit",
    h1: "Fonduri europene pentru ONG-uri și proiecte cu rezultate măsurabile",
    intro: "Pornește de la problema pe care o poate documenta ONG-ul și de la beneficiarii la care are acces. Un proiect de educație în parteneriat poate avea altă sursă de finanțare decât o inițiativă pentru participare civică sau drepturi.",
    category: "funding",
    parent: { label: "Fonduri europene", href: "/fonduri-europene" },
    contactService: "fonduri-europene",
    serviceType: ["Fonduri europene pentru ONG", "Proiecte sociale", "Proiecte educaționale"],
    audienceTitle: "Ce trebuie demonstrat într-un proiect pentru ONG",
    audienceIntro: "Proiectele nonprofit trebuie să demonstreze nevoia, capacitatea organizației și legătura dintre activități, beneficiari și rezultate.",
    audience: [
      "Grupul țintă și problema documentată pe care proiectul o adresează.",
      "Statutul organizației, experiența relevantă și dovezile activităților anterioare.",
      "Rolul de coordonator ori partener, contribuția asumată și cine poate justifica fiecare cheltuială.",
      "Cum va fi măsurat rezultatul pentru beneficiari, de exemplu prin participare, evaluări înainte și după sau dovezi ale serviciilor furnizate."
    ],
    benefitsTitle: "O logică de proiect ușor de evaluat",
    benefits: [
      { title: "Logică de intervenție", text: "Legăm problema, obiectivele, activitățile și rezultatele într-o structură coerentă." },
      { title: "Buget justificat", text: "Fiecare cost este asociat unei activități și unei nevoi reale din proiect." },
      { title: "Responsabilități clare", text: "Definim rolurile solicitantului, partenerilor și furnizorilor." }
    ],
    processTitle: "Cum pregătim proiectul unui ONG",
    steps: [
      { title: "Clarificarea nevoii", text: "Documentăm problema și beneficiarii vizați." },
      { title: "Verificarea apelului", text: "Analizăm eligibilitatea organizației, activităților și partenerilor." },
      { title: "Construcția proiectului", text: "Pregătim planul de activități, indicatorii, bugetul și anexele." },
      { title: "Implementare și raportare", text: "Organizăm dovezile, livrabilele și documentele necesare raportării." }
    ],
    faq: [
      ["Un ONG nou poate aplica?", "Depinde de apel. Unele programe cer experiență, vechime sau capacitate financiară demonstrabilă."],
      ["Parteneriatul este obligatoriu?", "Doar dacă ghidul îl impune sau dacă proiectul are nevoie reală de competențe și acces la beneficiari."],
      ["Cheltuielile cu personalul pot fi eligibile?", "Verifică în ghid ce formă de finanțare se folosește, ce activități și costuri sunt acoperite și ce documente trebuie păstrate. O sumă forfetară poate avea alte reguli de justificare decât rambursarea costurilor reale."],
      ["Unde caut un apel pentru ONG?", "Pentru educație, formare ori tineret, verifică acțiunile Erasmus+ aplicabile, inclusiv parteneriatele la scară mică. Pentru egalitate, drepturi ori implicare civică, consultă apelurile CERV. Eligibilitatea și rolurile partenerilor se verifică în documentația apelului."]
    ],
    related: [
      { href: "/consultanta-fonduri-europene", label: "Consultanță fonduri europene", text: "Procesul complet, de la analiză la implementare." },
      { href: "https://erasmus-plus.ec.europa.eu/ro/programme-guide/part-b/key-action-2/small-scale-partnerships", label: "Ghid oficial Erasmus+ pentru parteneriate la scară mică", text: "Condiții de eligibilitate și criterii de evaluare." },
      { href: "https://commission.europa.eu/funding-and-tenders/find-funding/eu-funding-programmes/citizens-equality-rights-and-values-programme/citizens-equality-rights-and-values-programme-overview_ro", label: "Programul CERV al Comisiei Europene", text: "Drepturi, egalitate și participare civică." },
      { href: "/contact?service=fonduri-europene", label: "Solicită o analiză", text: "Trimite contextul organizației și ideea de proiect." }
    ]
  },
  startup: {
    path: "/fonduri-europene-pentru-startup",
    title: "Fonduri europene pentru startup",
    metaDescription: "Fonduri europene pentru startup-uri: eligibilitate, plan de afaceri, buget, cofinanțare și obligațiile unei afaceri finanțate.",
    eyebrow: "Finanțare pentru afaceri noi",
    h1: "Fonduri europene pentru startup-uri cu un model de afaceri verificabil",
    intro: "Finanțarea nu înlocuiește cererea din piață. Verificăm dacă ideea, echipa, bugetul și calendarul pot susține obligațiile programului.",
    category: "funding",
    parent: { label: "Fonduri europene", href: "/fonduri-europene" },
    contactService: "fonduri-europene",
    serviceType: ["Fonduri europene startup", "Plan de afaceri", "Înființare afacere"],
    audienceTitle: "Ce trebuie clarificat înainte de aplicare",
    audienceIntro: "Programele pentru afaceri noi pot avea reguli despre momentul înființării, locuri de muncă, aport propriu și menținerea investiției.",
    audience: [
      "Cine poate fi solicitant și când trebuie înființată firma.",
      "Experiența echipei și validarea cererii din piață.",
      "Investiția minimă necesară pentru funcționarea afacerii.",
      "Obligațiile privind locurile de muncă, veniturile sau perioada de sustenabilitate."
    ],
    benefitsTitle: "Un plan de afaceri bazat pe ipoteze explicite",
    benefits: [
      { title: "Ipoteze verificate", text: "Separăm estimările comerciale de informațiile care pot fi documentate." },
      { title: "Investiție etapizată", text: "Prioritizăm costurile esențiale și evităm un buget construit doar pentru punctaj." },
      { title: "Obligații înțelese", text: "Explicăm ce trebuie menținut după finanțare și ce riscuri apar." }
    ],
    processTitle: "De la idee la un proiect care poate fi analizat",
    steps: [
      { title: "Validarea ideii", text: "Clarificăm clientul, problema, oferta și modul de vânzare." },
      { title: "Alegerea programului", text: "Verificăm solicitantul, activitatea, regiunea și calendarul." },
      { title: "Planul de afaceri", text: "Construim activitățile, bugetul și proiecțiile pe ipoteze explicite." },
      { title: "Pornirea operațională", text: "Pregătim pașii administrativi și obligațiile de după contractare." }
    ],
    faq: [
      ["Trebuie să am firma înființată înainte de aplicare?", "Depinde de program. Unele apeluri acceptă persoane care vor înființa firma ulterior, altele cer o societate existentă."],
      ["Finanțarea acoperă toate costurile?", "De regulă nu. Pot exista contribuții proprii, cheltuieli neeligibile și costuri care trebuie susținute înainte de rambursare."],
      ["Un plan de afaceri garantează finanțarea?", "Nu. Planul trebuie să respecte criteriile apelului, iar decizia aparține evaluatorului și autorității competente."]
    ],
    related: [
      { href: "/servicii-administrative/infiintare-pfa", label: "Înființare PFA", text: "Pașii administrativi pentru activitatea independentă." },
      { href: "/servicii-administrative/infiintare-srl", label: "Înființare SRL", text: "Pașii administrativi pentru înregistrarea societății." },
      { href: "/fonduri-europene-pentru-firme", label: "Fonduri pentru firme", text: "Pregătirea investițiilor realizate de companii." },
      { href: "/contact?service=fonduri-europene", label: "Verifică ideea de proiect", text: "Spune-ne ce vrei să finanțezi și în ce stadiu te afli." }
    ]
  },
  secretariat: {
    path: "/servicii-administrative/secretariat",
    title: "Servicii de secretariat externalizat",
    metaDescription: "Secretariat externalizat pentru firme: gestionarea corespondenței, programărilor, solicitărilor și termenelor după reguli convenite.",
    eyebrow: "Secretariat externalizat",
    h1: "Secretariat externalizat pentru solicitări și termene bine urmărite",
    intro: "Preluăm activități recurente de comunicare și organizare într-un flux cu aprobări, termene și responsabilități stabilite.",
    category: "admin",
    parent: { label: "Servicii administrative", href: "/servicii-administrative" },
    contactService: "secretariat",
    serviceType: ["Secretariat externalizat", "Gestionare corespondență", "Programări"],
    audienceTitle: "Activități care pot fi delegate",
    audienceIntro: "Pachetul se stabilește în funcție de volum, canalele folosite și nivelul de aprobare necesar.",
    audience: [
      "Preluarea și distribuirea corespondenței către persoanele responsabile.",
      "Programări, confirmări și evidența solicitărilor recurente.",
      "Pregătirea răspunsurilor standard și urmărirea termenelor.",
      "Centralizarea informațiilor necesare echipei sau managementului."
    ],
    benefitsTitle: "Un punct administrativ ușor de controlat",
    benefits: [
      { title: "Continuitate", text: "Solicitările sunt urmărite chiar și atunci când echipa internă este ocupată." },
      { title: "Reguli de escaladare", text: "Situațiile importante ajung rapid la persoana care poate decide." },
      { title: "Evidență clară", text: "Păstrăm istoricul solicitărilor, termenelor și răspunsurilor." }
    ],
    processTitle: "Cum preluăm fluxul de secretariat",
    steps: [
      { title: "Inventariem solicitările", text: "Stabilim canalele, tipurile de cereri și volumul estimat." },
      { title: "Definim regulile", text: "Clarificăm răspunsurile standard, aprobările și escaladările." },
      { title: "Preluăm un flux pilot", text: "Începem cu o zonă limitată și verificăm rezultatele." },
      { title: "Ajustăm serviciul", text: "Modificăm volumul și procedurile pe baza activității reale." }
    ],
    faq: [
      ["Serviciul poate începe cu un volum mic?", "Da. Este recomandat să începem cu un flux clar și să extindem după ce regulile funcționează."],
      ["Cine aprobă răspunsurile importante?", "Persoana desemnată de client. Regulile de aprobare și escaladare sunt stabilite înainte de preluare."],
      ["Cum sunt protejate informațiile?", "Accesul este limitat la activitățile contractate, cu reguli de confidențialitate și păstrare a datelor."]
    ],
    related: [
      { href: "/servicii-administrative/administrare-documente", label: "Administrare documente", text: "Organizare, evidență și urmărirea documentelor." },
      { href: "/servicii-administrative/infiintare-pfa", label: "Înființare PFA", text: "Sprijin administrativ pentru o activitate independentă." },
      { href: "/servicii-administrative/infiintare-srl", label: "Înființare SRL", text: "Sprijin administrativ pentru o societate nouă." },
      { href: "/contact?service=secretariat", label: "Cere o ofertă", text: "Descrie volumul și activitățile pe care vrei să le delegi." }
    ]
  },
  documents: {
    path: "/servicii-administrative/administrare-documente",
    title: "Administrare documente pentru firme",
    metaDescription: "Administrare documente pentru firme: înregistrare, verificare, clasificare, evidență și urmărirea termenelor într-un flux controlat.",
    eyebrow: "Organizarea documentelor",
    h1: "Administrare documente într-un circuit clar și verificabil",
    intro: "Organizăm primirea, verificarea, clasificarea, predarea și evidența documentelor după reguli convenite cu echipa ta.",
    category: "admin",
    parent: { label: "Servicii administrative", href: "/servicii-administrative" },
    contactService: "documente",
    serviceType: ["Administrare documente", "Evidență documente", "Arhivare operațională"],
    audienceTitle: "Ce poate include fluxul",
    audienceIntro: "Serviciul nu înlocuiește arhivarea legală specializată, dar organizează documentele operaționale și responsabilitățile zilnice.",
    audience: [
      "Înregistrarea documentelor primite și asocierea lor cu proiectul sau furnizorul corect.",
      "Verificarea elementelor obligatorii și semnalarea informațiilor lipsă.",
      "Clasificarea în foldere și nomenclatoare convenite cu clientul.",
      "Urmărirea documentelor care necesită aprobare, răspuns sau completare."
    ],
    benefitsTitle: "Mai multă trasabilitate, mai puține căutări",
    benefits: [
      { title: "Trasabilitate", text: "Este clar când a intrat documentul, unde se află și cine trebuie să acționeze." },
      { title: "Mai puține omisiuni", text: "Listele de verificare reduc documentele incomplete și termenele ratate." },
      { title: "Predare simplă", text: "Structura poate fi înțeleasă și continuată de membrii echipei." }
    ],
    processTitle: "Cum construim circuitul documentelor",
    steps: [
      { title: "Inventar", text: "Identificăm tipurile de documente și sursele lor." },
      { title: "Reguli de clasificare", text: "Stabilim denumiri, foldere, responsabilități și termene." },
      { title: "Prelucrare curentă", text: "Înregistrăm, verificăm și distribuim documentele." },
      { title: "Raportare", text: "Semnalăm lipsurile, blocajele și documentele care așteaptă acțiune." }
    ],
    faq: [
      ["Puteți lucra cu documente digitale și fizice?", "Fluxul poate include ambele categorii, dacă sunt stabilite clar predarea, accesul și responsabilitățile."],
      ["Serviciul include arhivare legală?", "Nu implicit. Putem organiza arhiva operațională; serviciile de arhivare supuse unor cerințe speciale trebuie contractate separat."],
      ["Putem folosi structura noastră existentă?", "Da. Adaptăm fluxul la instrumentele și nomenclatoarele deja folosite, dacă acestea sunt funcționale."]
    ],
    related: [
      { href: "/servicii-administrative/secretariat", label: "Secretariat externalizat", text: "Urmărirea solicitărilor și comunicării recurente." },
      { href: "/servicii-administrative", label: "Toate serviciile administrative", text: "Vezi procesele care pot fi externalizate." },
      { href: "/contact?service=documente", label: "Solicită o evaluare", text: "Descrie documentele și volumul lunar estimat." }
    ]
  },
  companySetup: {
    path: "/servicii-administrative/infiintare-firma",
    title: "Înființare firmă: PFA sau SRL",
    metaDescription: "Înființare firmă cu sprijin administrativ pentru alegerea traseului PFA sau SRL, clarificarea situației, pregătirea dosarului și urmărirea înregistrării.",
    eyebrow: "Înființare firmă",
    h1: "Înființare firmă: clarifică dacă ai nevoie de PFA sau SRL",
    intro: "Pornim de la activitatea, sediul și modul în care vrei să lucrezi, apoi îți explicăm diferențele administrative dintre PFA și SRL. Alegerea finală se validează, când este necesar, cu un contabil sau un profesionist juridic autorizat.",
    category: "admin",
    parent: { label: "Servicii administrative", href: "/servicii-administrative" },
    contactService: "infiintare-firma",
    serviceType: ["Înființare firmă", "Înființare PFA", "Înființare SRL", "Acte firmă", "Înregistrare firmă"],
    audienceTitle: "Ce clarificăm înainte să alegi traseul",
    audienceIntro: "PFA și SRL presupun trasee diferite. Începem cu activitatea și modul în care vrei să lucrezi, apoi îți cerem punctual informațiile necesare situației tale.",
    audience: [
      "Activitatea principală, serviciile oferite și codurile CAEN avute în vedere.",
      "Dacă vei lucra singur sau împreună cu asociați, administratori ori angajați.",
      "Locul în care va fi declarată și desfășurată activitatea.",
      "Aspectele fiscale, contabile sau juridice care trebuie validate separat înainte de decizie."
    ],
    benefitsTitle: "Ce primești înainte de pregătirea dosarului",
    benefits: [
      { title: "Comparație administrativă clară", text: "Separăm informațiile și pașii specifici unui PFA de cei necesari pentru un SRL." },
      { title: "Solicitare adaptată situației", text: "După alegerea traseului, îți cerem numai informațiile și actele necesare cazului tău." },
      { title: "Dosar urmărit", text: "Verificăm administrativ documentele și urmărim eventualele completări până la soluționare." }
    ],
    processTitle: "Cum începe înființarea firmei",
    steps: [
      { title: "Descrii activitatea", text: "Ne spui ce vei face, unde va fi sediul și cine va participa la activitate." },
      { title: "Comparăm traseele", text: "Îți prezentăm diferențele administrative dintre PFA și SRL și marcăm deciziile care cer validare specializată." },
      { title: "Alegi și validezi", text: "Confirmi forma potrivită după ce ai toate informațiile administrative, fiscale și juridice relevante." },
      { title: "Organizăm dosarul", text: "Centralizăm documentele, verificăm concordanța datelor și urmărim pașii de înregistrare." }
    ],
    faq: [
      ["Este mai potrivit un PFA sau un SRL?", "Depinde de activitate, modul de lucru, persoanele implicate și implicațiile fiscale și juridice. Noi clarificăm traseul administrativ; decizia fiscală sau juridică se validează cu profesioniști autorizați."],
      ["Pot începe dacă nu am ales încă forma de organizare?", "Da. Discuția inițială este tocmai pentru a centraliza informațiile necesare și a separa pașii pentru PFA de cei pentru SRL."],
      ["Cum aflu ce documente sunt necesare?", "După discuția inițială îți cerem punctual documentele relevante situației tale. Actele ori avizele emise de terți rămân supuse procedurilor și termenelor acestora."],
      ["Puteți garanta termenul de înregistrare?", "Nu. Putem urmări pregătirea și completările, însă termenul final depinde de documentele furnizate și de instituțiile competente."]
    ],
    related: [
      { href: "/servicii-administrative/infiintare-pfa", label: "Înființare PFA", text: "Vezi cum organizăm traseul administrativ pentru activitatea independentă." },
      { href: "/servicii-administrative/infiintare-srl", label: "Înființare SRL", text: "Vezi cum organizăm traseul administrativ pentru o societate." },
      { href: "/servicii-administrative", label: "Servicii administrative", text: "Continuă cu documente, secretariat și activități recurente de back-office." }
    ]
  },
  pfaSetup: {
    path: "/servicii-administrative/infiintare-pfa",
    title: "Înființare PFA: acte și pași administrativi",
    metaDescription: "Sprijin administrativ pentru înființarea unui PFA: clarificarea activității, pregătirea dosarului și urmărirea etapelor de înregistrare.",
    eyebrow: "Înființare PFA",
    h1: "Înființare PFA, cu pașii administrativi bine organizați",
    intro: "Clarificăm activitatea pe care vrei să o desfășori, apoi îți cerem punctual informațiile necesare și urmărim dosarul. Serviciul este administrativ și nu înlocuiește analiza juridică, fiscală sau contabilă.",
    category: "admin",
    parent: { label: "Servicii administrative", href: "/servicii-administrative" },
    contactService: "infiintare-pfa",
    serviceType: ["Înființare PFA", "Acte PFA", "Deschidere PFA", "Înregistrare PFA", "Cod CAEN PFA"],
    audienceTitle: "Ce clarificăm înainte de pregătirea unui PFA",
    audienceIntro: "Lista exactă depinde de activitate, sediu și cerințele aplicabile profesiei. Pornim de la situația concretă, nu de la un formular generic.",
    audience: [
      "Activitatea principală și activitățile secundare pe care vrei să le autorizezi.",
      "Documentele care pot demonstra pregătirea sau experiența, dacă domeniul le solicită.",
      "Sediul profesional și dreptul de folosință asupra spațiului declarat.",
      "Informațiile care trebuie confirmate separat cu un contabil sau alt profesionist autorizat."
    ],
    benefitsTitle: "Un dosar PFA pregătit pe situația ta",
    benefits: [
      { title: "Cerințe explicate pe cazul tău", text: "Îți cerem informațiile necesare după ce înțelegem activitatea și sediul avut în vedere." },
      { title: "Verificare administrativă", text: "Semnalăm datele lipsă, documentele neclare și neconcordanțele vizibile înainte de transmitere." },
      { title: "Pași urmăriți până la final", text: "Ținem evidența depunerii, completărilor și documentelor emise după înregistrare." }
    ],
    processTitle: "Pașii administrativi pentru înființarea PFA-ului",
    steps: [
      { title: "Definim activitatea", text: "Clarificăm serviciile oferite, codurile CAEN avute în vedere și eventualele condiții profesionale." },
      { title: "Verificăm sediul și actele", text: "Stabilim informațiile despre sediu și documentele care trebuie obținute sau semnate." },
      { title: "Organizăm dosarul", text: "Centralizăm datele și verificăm administrativ documentele înainte de transmitere." },
      { title: "Urmărim înregistrarea", text: "Ținem evidența solicitărilor de completare și a documentelor primite la final." }
    ],
    faq: [
      ["Cum aflu ce acte sunt necesare pentru PFA?", "După discuția inițială îți comunicăm punctual documentele administrative relevante activității, sediului și situației descrise."],
      ["Este necesară o diplomă sau experiență profesională?", "Pentru anumite activități pot exista cerințe privind pregătirea sau experiența. Acestea se verifică raportat la activitatea concretă și la regulile în vigoare."],
      ["Cât durează înființarea unui PFA?", "Durata depinde de pregătirea documentelor și de eventualele solicitări de completare ale instituției. Nu promitem un termen pe care nu îl putem controla."],
      ["Mă ajutați să aleg între PFA și SRL?", "Putem explica diferențele administrative și informațiile necesare. Implicațiile juridice, fiscale și contabile trebuie validate cu profesioniști autorizați."]
    ],
    related: [
      { href: "/servicii-administrative/infiintare-firma", label: "PFA sau SRL?", text: "Compară traseele administrative înainte de alegerea formei." },
      { href: "/servicii-administrative", label: "Servicii administrative", text: "Vezi toate activitățile care pot fi preluate." },
      { href: "/servicii-administrative/infiintare-srl", label: "Înființare SRL", text: "Vezi documentele și etapele specifice unei societăți." },
      { href: "/contact?service=infiintare-pfa", label: "Solicită sprijin pentru PFA", text: "Descrie activitatea și sediul avut în vedere." }
    ]
  },
  srlSetup: {
    path: "/servicii-administrative/infiintare-srl",
    title: "Înființare SRL: acte și pași administrativi",
    metaDescription: "Sprijin administrativ pentru înființarea unui SRL: clarificarea structurii, pregătirea dosarului și urmărirea etapelor de înregistrare.",
    eyebrow: "Înființare SRL",
    h1: "Înființare SRL, cu datele și pașii pregătiți coerent",
    intro: "Clarificăm structura societății, apoi îți cerem punctual informațiile necesare și urmărim pașii administrativi ai dosarului. Deciziile juridice, fiscale și contabile se validează separat atunci când este necesar.",
    category: "admin",
    parent: { label: "Servicii administrative", href: "/servicii-administrative" },
    contactService: "infiintare-srl",
    serviceType: ["Înființare SRL", "Acte SRL", "Deschidere firmă", "Înregistrare SRL", "Cod CAEN SRL"],
    audienceTitle: "Ce trebuie stabilit înainte de pregătirea SRL-ului",
    audienceIntro: "Un dosar coerent începe cu decizii clare despre persoanele implicate, sediu și activități. Separăm informațiile administrative de aspectele care cer consultanță de specialitate.",
    audience: [
      "Denumirea avută în vedere și activitățile pentru care va funcționa societatea.",
      "Asociații, administratorul și modul în care sunt distribuite responsabilitățile declarate.",
      "Sediul social și modul în care va fi folosit spațiul.",
      "Aspectele care trebuie confirmate înainte de pregătirea dosarului."
    ],
    benefitsTitle: "O înființare de SRL fără documente împrăștiate",
    benefits: [
      { title: "Date centralizate", text: "Organizăm într-un singur flux informațiile despre societate, persoane, sediu și activități." },
      { title: "Dosar verificat administrativ", text: "Semnalăm câmpurile incomplete și diferențele dintre documente înainte de transmitere." },
      { title: "Continuitate după înregistrare", text: "Putem continua cu organizarea documentelor, secretariat și alte activități recurente de back-office." }
    ],
    processTitle: "Pașii administrativi pentru înființarea SRL-ului",
    steps: [
      { title: "Clarificăm structura", text: "Centralizăm denumirea, asociații, administratorul, sediul și activitățile urmărite." },
      { title: "Pregătim informațiile", text: "Stabilim documentele, declarațiile și semnăturile necesare situației descrise." },
      { title: "Verificăm dosarul", text: "Comparăm datele dintre documente și semnalăm elementele lipsă sau neclare." },
      { title: "Urmărim soluționarea", text: "Ținem evidența transmiterii, completărilor și documentelor eliberate la final." }
    ],
    faq: [
      ["Cum aflu ce acte sunt necesare pentru SRL?", "După clarificarea structurii, sediului și activităților, îți comunicăm punctual documentele administrative relevante situației tale."],
      ["Pot înființa un SRL cu asociat unic?", "Există situații în care societatea poate avea asociat unic, însă structura și documentele trebuie verificate pentru cazul concret și regulile în vigoare."],
      ["Cât durează înregistrarea SRL-ului?", "Durata este influențată de pregătirea documentelor, verificările instituției și eventualele completări. Urmărim etapele, fără să garantăm un termen extern."],
      ["Serviciul include contabilitate sau consultanță juridică?", "Nu. Organizăm administrativ înființarea. Pentru decizii juridice, fiscale sau contabile indicăm aspectele care trebuie validate cu un profesionist autorizat."]
    ],
    related: [
      { href: "/servicii-administrative/infiintare-firma", label: "PFA sau SRL?", text: "Compară traseele administrative înainte de alegerea formei." },
      { href: "/servicii-administrative", label: "Servicii administrative", text: "Vezi toate activitățile care pot fi preluate." },
      { href: "/servicii-administrative/infiintare-pfa", label: "Înființare PFA", text: "Pașii pentru o activitate desfășurată independent." },
      { href: "/contact?service=infiintare-srl", label: "Solicită sprijin pentru SRL", text: "Trimite informațiile despre activitate, persoane și sediu." }
    ]
  }
} satisfies Record<string, SeoServicePageConfig>;
