import { LegalPage } from "@/components/legal-page";
import { createPageMetadata } from "@/lib/metadata";
import { consumerDisputeUrl, privacyNoticeUpdated } from "@/lib/privacy-config";
import { siteConfig } from "@/lib/site-config";
import { breadcrumbSchema, JsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Termeni și condiții de utilizare și colaborare",
  description: `Condițiile de utilizare a website-ului ${siteConfig.name}, limitele informațiilor publicate și cadrul general al solicitărilor și serviciilor.`,
  path: "/termeni",
  index: false
});

export default function TermsPage() {
  const legal = siteConfig.legal;

  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Acasă", path: "/" },
        { name: "Termeni și condiții", path: "/termeni" }
      ])} />
      <LegalPage
        eyebrow="Informații contractuale și reguli de utilizare"
        title="Termeni și condiții"
        updated={privacyNoticeUpdated}
        intro="Acești termeni descriu utilizarea site-ului și transmiterea solicitărilor. Oferta și contractul încheiat separat stabilesc serviciile convenite, cu respectarea drepturilor obligatorii prevăzute de lege."
        notice={!legal.isComplete ? (
          <>
            <strong>NECESITĂ CONFIRMARE din partea proprietarului</strong>
            Lipsesc denumirea juridică, numărul de înregistrare și codul fiscal. Aceste informații trebuie confirmate înaintea contractării comerciale.
          </>
        ) : undefined}
        sections={[
          {
            title: "1. Operatorul website-ului",
            content: [
              legal.isComplete
                ? `Website-ul este operat de ${legal.entityName}, nr. de înregistrare ${legal.registrationNumber}, CUI ${legal.taxId}, sediul ${legal.registeredOffice}.`
                : `Website-ul este prezentat sub denumirea comercială ${siteConfig.name}. Identitatea juridică completă a operatorului necesită confirmarea proprietarului înaintea contractării.`,
              `Contact: ${siteConfig.email}, telefon ${siteConfig.phoneDisplay}.${siteConfig.schedule ? ` Program de contact: ${siteConfig.schedule}.` : ""}`
            ],
            links: [
              { label: "Legea nr. 365/2002 — Portal Legislativ", href: "https://legislatie.just.ro/Public/DetaliiDocument/77218" }
            ]
          },
          {
            title: "2. Definiții și domeniu de aplicare",
            content: [
              "«Website» înseamnă paginile și funcționalitățile accesibile prin domeniul configurat pentru Capital European. «Utilizator» înseamnă orice persoană care accesează website-ul sau transmite o solicitare. «Client» înseamnă persoana fizică ori juridică ce încheie un contract de servicii.",
              "Website-ul se adresează în principal profesioniștilor, firmelor, IMM-urilor și ONG-urilor. Dacă utilizatorul are calitatea legală de consumator, drepturile imperative conferite de legislația protecției consumatorilor nu sunt limitate prin acești termeni."
            ]
          },
          {
            title: "3. Utilizarea formularului și preferințele de confidențialitate",
            content: [
              "Folosim datele pe care le transmiți prin formular pentru a analiza solicitarea și a-ți răspunde. Politica de confidențialitate explică prelucrarea datelor și drepturile tale.",
              "Poți solicita o ofertă și poți accesa conținutul indiferent de alegerea făcută pentru cookie-urile opționale."
            ],
            links: [{ label: "Politica de confidențialitate", href: "/confidentialitate" }]
          },
          {
            title: "4. Scopul și natura informațiilor publicate",
            content: [
              "Conținutul are scop general, informativ și de prezentare. Nu constituie consultanță juridică, fiscală, contabilă sau o opinie profesională adaptată unei situații concrete.",
              "Ghidurile, calendarele, valorile și condițiile programelor de finanțare se pot modifica prin acte, corrigenda sau instrucțiuni ale autorităților. Utilizatorul trebuie să consulte documentația oficială aplicabilă la data deciziei."
            ]
          },
          {
            title: "5. Solicitările și formarea contractului",
            content: [
              "Mesajul trimis prin formular, email sau telefon reprezintă o invitație la discuție, nu o comandă acceptată și nu un contract. Putem solicita documente suplimentare sau refuza motivat o solicitare care nu intră în domeniul serviciilor.",
              "Încheiem contractul separat prin acceptarea explicită a ofertei, în condițiile prevăzute de lege. Oferta precizează obiectul, livrabilele, tarifele, termenele și condițiile de încetare.",
              "Orice termen menționat înaintea contractului este estimativ, dacă nu este confirmat în scris ca termen ferm."
            ]
          },
          {
            title: "6. Servicii privind fondurile europene",
            content: [
              "Analiza de eligibilitate este realizată pe baza informațiilor și documentelor disponibile la momentul evaluării. O concluzie preliminară nu garantează eligibilitatea finală sau aprobarea finanțării.",
              "Deciziile privind admisibilitatea, punctajul, contractarea, plata și eventualele corecții aparțin autorităților competente. Capital European nu poate garanta aprobarea, punctajul, data evaluării sau plata ajutorului.",
              "Modificarea ghidului, epuizarea bugetului, suspendarea apelului, indisponibilitatea platformei sau interpretarea autorității pot afecta proiectul fără culpa consultantului."
            ]
          },
          {
            title: "7. Servicii administrative și înființare firmă",
            content: [
              "Serviciile administrative pot include organizarea documentelor, secretariat, back-office, urmărirea fluxurilor și sprijin procedural, în limitele definite prin ofertă.",
              "Asistența pentru înființarea firmei nu înlocuiește consultanța unui avocat, notar, contabil sau consultant fiscal atunci când legea ori situația concretă impune o asemenea calificare.",
              "Depunerea sau semnarea documentelor în numele clientului se face numai de persoanele care au acest drept, cu împuternicirea și calificarea cerute de procedura aplicabilă."
            ]
          },
          {
            title: "8. Obligațiile utilizatorului și ale clientului",
            content: [
              "Utilizatorul și clientul trebuie să furnizeze informații complete, exacte, actuale și obținute legal, să verifice documentele înainte de aprobare și să respecte termenele comunicate.",
              "Clientul răspunde pentru autenticitatea documentelor, realitatea declarațiilor, drepturile asupra conținutului transmis și deciziile sale comerciale.",
              "Eventualele modificări ale termenelor și costurilor se stabilesc în condițiile legii și ale contractului încheiat."
            ],
            items: [
              "să desemneze persoane de contact cu putere de decizie;",
              "să comunice imediat orice schimbare relevantă;",
              "să nu transmită date sau documente fără drept;",
              "să păstreze copii și evidențe proprii ale documentelor aprobate;",
              "să respecte obligațiile de cofinanțare, achiziții, raportare și arhivare aplicabile."
            ]
          },
          {
            title: "9. Utilizări interzise",
            content: [
              "Este interzisă utilizarea website-ului pentru activități ilegale, fraudă, transmiterea de cod malițios, testarea neautorizată a securității, suprasolicitarea infrastructurii, colectarea automată masivă de conținut sau încălcarea drepturilor altor persoane.",
              "Putem bloca solicitările automate, abuzive, amenințătoare ori care urmăresc obținerea neautorizată de informații și putem păstra dovezile necesare apărării drepturilor."
            ]
          },
          {
            title: "10. Tarife, facturare și taxe",
            content: [
              "Prețurile afișate se referă la serviciile descrise lângă ele. Pentru solicitările personalizate, oferta va preciza livrabilele, prețul total în lei, regimul TVA, plata și eventualele costuri terțe înainte de asumarea vreunei obligații.",
              "Oferta precizează ce costuri sunt incluse și ce taxe sau servicii ale terților se plătesc separat. Pentru Start-Up Nation oferim asistență administrativă opțională. Cursul din program este gratuit. Înscrierea în program se face prin platforma oficială, potrivit condițiilor publicate de autoritate."
            ],
            links: [{ label: "Platforma oficială Start-Up Nation", href: "https://minimis.imm.gov.ro/" }]
          },
          {
            title: "11. Informații pentru consumatori și dreptul de retragere",
            content: [
              "Formularul site-ului servește exclusiv la solicitarea unei oferte. Contractarea și plata au loc separat.",
              "Dacă închei un contract la distanță în calitate de consumator, primești în prealabil informațiile despre serviciu, condițiile de executare, prețul total cu taxele aplicabile, modalitatea de depunere a reclamațiilor și condițiile și formularul de retragere, după caz. Ai dreptul la o confirmare a contractului pe un suport durabil, de exemplu prin e-mail.",
              `Pentru serviciile contractate la distanță, termenul obișnuit de retragere este de 14 zile de la încheierea contractului. Când ai dreptul la retragere, îl poți exercita prin formularul-tip sau printr-o declarație neechivocă, de exemplu prin e-mail la ${siteConfig.email} ori prin poștă la sediul de mai sus.`,
              "Dacă vrei începerea prestării în perioada de retragere pentru un contract cu plată, legea cere o solicitare expresă. Dacă te retragi după ce ai cerut începerea prestării, poate fi datorată suma proporțională pentru serviciile prestate, în condițiile legii. Dreptul se poate pierde la executarea integrală după ce ai cerut expres începerea și ai confirmat că înțelegi când se pierde dreptul."
            ],
            links: [
              { label: "OUG nr. 34/2014 — drepturile consumatorilor în contracte", href: "https://legislatie.just.ro/Public/DetaliiDocument/158913" }
            ]
          },
          {
            title: "12. Proprietate intelectuală",
            content: [
              "Textele, identitatea vizuală, structura, grafica și elementele originale ale website-ului sunt protejate de legislația proprietății intelectuale și aparțin operatorului sau licențiatorilor săi.",
              "Este permisă consultarea și citarea limitată cu indicarea sursei. Reproducerea substanțială, publicarea, revânzarea, modificarea sau utilizarea comercială necesită acord scris.",
              "Drepturile asupra livrabilelor create pentru un client sunt stabilite exclusiv prin contractul de servicii."
            ]
          },
          {
            title: "13. Disponibilitate, securitate și legături externe",
            content: [
              "Depunem eforturi rezonabile pentru disponibilitate și securitate, dar nu garantăm funcționarea neîntreruptă, absența erorilor sau compatibilitatea cu orice dispozitiv.",
              "Putem suspenda temporar website-ul pentru mentenanță, actualizări, incidente, măsuri de securitate sau cauze externe.",
              "Linkurile către autorități și terți sunt oferite informativ. Nu controlăm conținutul, disponibilitatea ori practicile lor și nu rezultă o afiliere din simpla includere a unui link."
            ]
          },
          {
            title: "14. Limitarea răspunderii",
            content: [
              "Răspunderea pentru serviciile contractate se stabilește în condițiile legii și ale contractului. Consumatorii păstrează toate drepturile și remediile prevăzute de normele imperative.",
              "Răspunderea aferentă serviciilor contractate, eventualele plafoane și excluderi sunt stabilite prin contract, raportat la natura serviciului și riscurile asumate."
            ]
          },
          {
            title: "15. Confidențialitate și date cu caracter personal",
            content: [
              "Datele personale sunt prelucrate conform Politicii de confidențialitate. Cookie-urile și tehnologiile similare sunt descrise separat în Politica de cookies.",
              "Obligațiile de confidențialitate privind informațiile comerciale și documentele de proiect vor fi detaliate în contract sau într-un acord separat, după caz."
            ]
          },
          {
            title: "16. Forța majoră și evenimente în afara controlului",
            content: [
              "Nicio parte nu răspunde pentru neexecutarea cauzată de un eveniment extern, imprevizibil, absolut invincibil și inevitabil, în condițiile legii.",
              "Incidentele platformelor autorităților, schimbările legislative urgente, atacurile cibernetice extinse ori indisponibilitatea furnizorilor pot conduce la ajustarea rezonabilă a termenelor, fără a înlătura obligația de informare și limitare a efectelor."
            ]
          },
          {
            title: "17. Modificarea și separabilitatea termenilor",
            content: [
              "Putem actualiza termenii pentru schimbări legislative, operaționale sau tehnice. Noua versiune se aplică utilizării ulterioare publicării și nu modifică retroactiv contractele deja încheiate.",
              "Dacă o clauză este nulă sau inaplicabilă, celelalte prevederi rămân valabile, iar clauza va fi interpretată în limita maximă permisă de lege."
            ]
          },
          {
            title: "18. Legea aplicabilă și soluționarea disputelor",
            content: [
              `Poți transmite o reclamație la ${siteConfig.email} sau prin poștă la sediul operatorului.`,
              "Poți sesiza ANPC, poți solicita soluționarea alternativă a litigiilor eligibile prin platforma SAL sau poți apela la instanțele competente potrivit legii.",
              "Termenii sunt guvernați de legea română, cu respectarea normelor imperative de protecție a consumatorilor."
            ],
            links: [
              { label: "Autoritatea Națională pentru Protecția Consumatorilor (ANPC)", href: "https://www.anpc.ro/" },
              { label: "Depune o solicitare SAL — platforma ANPC", href: consumerDisputeUrl }
            ]
          }
        ]}
      />
    </>
  );
}
