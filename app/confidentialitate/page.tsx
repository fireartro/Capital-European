import { LegalPage } from "@/components/legal-page";
import { createPageMetadata } from "@/lib/metadata";
import { googleAnalyticsId, privacyNoticeUpdated } from "@/lib/privacy-config";
import { siteConfig } from "@/lib/site-config";
import { breadcrumbSchema, JsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Politica de confidențialitate",
  description: "Află cine prelucrează datele tale, în ce scop și cum îți poți exercita drepturile.",
  path: "/confidentialitate",
  index: false
});

export default function PrivacyPage() {
  const legal = siteConfig.legal;

  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Acasă", path: "/" },
        { name: "Politica de confidențialitate", path: "/confidentialitate" }
      ])} />
      <LegalPage
        eyebrow="Protecția datelor"
        title="Politica de confidențialitate"
        updated={privacyNoticeUpdated}
        intro="Această informare se aplică persoanelor care vizitează site-ul Capital European, cer o ofertă sau ne contactează în nume propriu ori în numele unei organizații."
        sections={[
          {
            title: "1. Operatorul și contactul pentru date personale",
            content: [
              `Site-ul Capital European este operat de ${legal.entityName}, înregistrată la Registrul Comerțului sub nr. ${legal.registrationNumber}, cod fiscal ${legal.taxId}, cu sediul social în ${legal.registeredOffice}.`,
              `Pentru întrebări și solicitări privind datele personale, ne poți scrie la ${siteConfig.email} sau la sediul social.`
            ],
            links: [{ label: "Contact pentru protecția datelor", href: `mailto:${siteConfig.email}` }]
          },
          {
            title: "2. Solicitări, oferte și contracte",
            content: [
              "Prin formular primim numele, adresa de email, serviciul ales și mesajul. Telefonul, organizația și programul de finanțare sunt opționale. Folosim câmpurile obligatorii pentru a înțelege solicitarea și a răspunde. Dacă lipsesc, formularul nu poate fi trimis. Trimite doar informațiile necesare întrebării tale. Pentru acte de identitate sau documente cu date sensibile, cere-ne un canal adecvat.",
              "Pentru a răspunde unei cereri de ofertă în nume propriu, prelucrăm datele necesare demersurilor precontractuale cerute de tine. Pentru prestarea unui serviciu solicitat în nume propriu, prelucrăm datele necesare executării contractului. Temeiul este art. 6 alin. (1) lit. (b) din GDPR.",
              "Pentru întrebări generale și când reprezinți o firmă sau altă organizație, folosim datele de contact și corespondența în interesul nostru legitim de a răspunde și a menține legătura cu persoana de contact. Dacă e necesar să verificăm calitatea de reprezentant, putem folosi date de la organizația respectivă sau din registre publice. Temeiul este art. 6 alin. (1) lit. (f) din GDPR.",
              "Folosim datele necesare facturării și raportării potrivit obligațiilor legale aplicabile, în baza art. 6 alin. (1) lit. (c) din GDPR. În cazul unei reclamații sau dispute, păstrăm dovezile relevante în interesul legitim de a constata, exercita ori apăra un drept, conform art. 6 alin. (1) lit. (f)."
            ]
          },
          {
            title: "3. Funcționarea site-ului, securitate și opțiuni",
            content: [
              "Furnizorii tehnici pot prelucra adresa IP, data și ora accesului și datele tehnice ale cererii. La trimiterea formularului, aplicația folosește o amprentă derivată din adresa IP pentru a limita solicitările repetate. Păstrarea securității și disponibilității site-ului este interesul nostru legitim, conform art. 6 alin. (1) lit. (f) din GDPR.",
              "Dacă activezi conținutul extern, Google Maps primește date tehnice de la browser, inclusiv adresa IP, pentru a încărca harta. Temeiul activării hărții este consimțământul, conform art. 6 alin. (1) lit. (a) din GDPR. Îți poți schimba alegerea oricând din «Preferințe cookies».",
              ...(googleAnalyticsId ? [
                "Dacă activezi analiza de audiență, Google Analytics 4 folosește identificatori de browser și date despre vizite și interacțiuni pentru statistici privind utilizarea site-ului. Temeiul este consimțământul, conform art. 6 alin. (1) lit. (a) din GDPR."
              ] : []),
              "Dacă alegi să ne scrii prin WhatsApp sau să deschizi Google Maps ori profilul Google Business, vei continua pe platforma respectivă, potrivit regulilor ei de confidențialitate."
            ],
            links: [
              { label: "Politica de cookies și setări", href: "/cookies" },
              { label: "Confidențialitate WhatsApp pentru SEE", href: "https://www.whatsapp.com/legal/privacy-policy-eea" }
            ]
          },
          {
            title: "4. Cui îi pot fi comunicate datele",
            content: [
              "Folosim Vercel pentru găzduire. Pentru protecția formularului, aplicația poate stoca amprenta tehnică și numărul de încercări într-un serviciu PostgreSQL. Solicitările sunt livrate operatorului prin serviciul de email configurat, prin Resend sau, când este configurată o integrare, către serviciul care preia solicitările. Corespondența este disponibilă persoanelor care gestionează solicitările și relația cu clienții.",
              "Furnizorii de hartă și analiză primesc datele descrise mai sus numai când funcția lor este activată. Dacă serviciul solicitat o impune, putem comunica datele necesare furnizorilor implicați în executare sau autorităților care le solicită în condițiile legii."
            ]
          },
          {
            title: "5. Transferuri internaționale",
            content: [
              "Unii furnizori, inclusiv cei de găzduire, email și servicii Google, pot prelucra date în SUA sau în alte țări din afara Spațiului Economic European. Pentru transferurile către destinatari din SUA acoperiți de certificarea EU–US Data Privacy Framework, mecanismul este decizia de adecvare a Comisiei Europene. Acolo unde se aplică alte garanții, acestea pot include clauzele contractuale standard ale Comisiei Europene.",
              `Resend declară că stochează conținutul mesajelor și jurnalele de livrare în SUA. Pentru detalii despre destinatarii efectivi și garanțiile aplicabile fiecărui transfer sau pentru a cere o copie a garanțiilor, scrie-ne la ${siteConfig.email}.`
            ],
            links: [
              { label: "Vercel — acordul de prelucrare a datelor", href: "https://vercel.com/legal/dpa" },
              { label: "Resend — prelucrarea datelor", href: "https://resend.com/security/gdpr" },
              { label: "Google — politica de confidențialitate", href: "https://policies.google.com/privacy?hl=ro" },
              { label: "Comisia Europeană — transferuri UE–SUA", href: "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en" }
            ]
          },
          {
            title: "6. Cât păstrăm datele",
            content: [
              "Pentru cereri care nu duc la un contract, durata se stabilește în funcție de timpul necesar răspunsului, clarificărilor și urmăririi ofertei. Când există o dispută sau o obligație de păstrare, conservăm documentele relevante pentru perioada cerută de lege sau necesară soluționării și apărării drepturilor. Pentru documentele contractuale și de finanțare, durata depinde de tipul documentului, termenul legal și condițiile programului.",
              `Limita tehnică pentru formular folosește o fereastră de 10 minute. Înregistrările expirate sunt curățate când aplicația prelucrează solicitări ulterioare. Furnizorii de găzduire și email aplică propriile intervale de păstrare, în funcție de serviciu și de plan. Pentru a afla durata aplicată datelor tale, ne poți scrie la ${siteConfig.email}.`,
              "Preferința pentru cookies este valabilă 180 de zile. Politica de cookies indică duratele disponibile pentru stocarea de pe dispozitiv."
            ]
          },
          {
            title: "7. Drepturile tale și reclamații",
            content: [
              "Poți cere acces și o copie a datelor, rectificarea, ștergerea, restricționarea ori portabilitatea, în condițiile GDPR. Te poți opune oricând prelucrării bazate pe interes legitim, din motive legate de situația ta. Poți retrage consimțământul din «Preferințe cookies». Prelucrările realizate legal înainte de retragere rămân valabile.",
              `Trimite cererile la ${siteConfig.email}. Răspundem în principiu în cel mult o lună. În situațiile prevăzute de GDPR, termenul se poate prelungi cu până la două luni, cu informare în prima lună. Poți depune plângere la ANSPDCP sau la autoritatea competentă din statul UE unde locuiești, lucrezi sau unde consideri că a avut loc încălcarea.`,
              "Solicitările, ofertele și evaluările de eligibilitate sunt analizate de persoane."
            ],
            links: [
              { label: "ANSPDCP — depunerea unei plângeri", href: "https://www.dataprotection.ro/?page=Plangeri_pagina_principala" },
              { label: "Regulamentul (UE) 2016/679", href: "https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=ro" }
            ]
          }
        ]}
      />
    </>
  );
}
