import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { LegalPage } from "@/components/legal-page";
import { createPageMetadata } from "@/lib/metadata";
import { googleAnalyticsId, privacyNoticeUpdated } from "@/lib/privacy-config";
import { breadcrumbSchema, JsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Politica de cookies",
  description: "Află ce se stochează pe dispozitiv și cum îți poți gestiona preferințele.",
  path: "/cookies",
  index: false
});

export default function CookiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Acasă", path: "/" },
        { name: "Politica de cookies", path: "/cookies" }
      ])} />
      <LegalPage
        eyebrow="Preferințe de confidențialitate"
        title="Politica de cookies"
        updated={privacyNoticeUpdated}
        intro="Poți folosi site-ul cu toate funcțiile opționale refuzate. Din «Preferințe cookies» poți schimba oricând opțiunile pentru acest browser."
        actions={<CookieSettingsButton />}
        sections={[
          {
            title: "Alegerea ta și temeiul legal",
            content: [
              "Un cookie este o informație pe care browserul o păstrează pe dispozitiv. Folosim și stocarea locală a browserului (localStorage) pentru a reține alegerea ta. Legea nr. 506/2004, art. 4 alin. (5) și (6), reglementează accesarea și stocarea informațiilor pe dispozitiv. Pornim funcțiile opționale după ce le-ai acceptat, iar stocarea strict necesară este folosită pentru a furniza funcțiile solicitate.",
              "Poți refuza opțiunile din primul ecran sau selecta individual funcțiile din setări. Opțiunile sunt dezactivate la prima vizită, la expirarea alegerii sau când nu mai există o alegere valabilă."
            ],
            links: [
              { label: "Legea nr. 506/2004", href: "https://legislatie.just.ro/Public/DetaliiDocument/172094" },
              { label: "Politica de confidențialitate", href: "/confidentialitate" }
            ]
          },
          {
            title: "Stocare strict necesară",
            content: [
              "ce_cookie_consent_v5 — stocare proprie Capital European ce reține opțiunile, versiunea setărilor și data alegerii. Este valabilă 180 de zile. Folosim localStorage și, dacă acesta nu este disponibil la scriere, un cookie pe domeniul nostru, cu aceeași durată. Dacă browserul blochează ambele mecanisme, opțiunea poate fi disponibilă doar cât folosești pagina.",
              "capital_admin_session — cookie propriu de autentificare, setat numai pentru utilizatorii care se conectează la administrare. Sesiunea are o durată maximă implicită de 60 de minute, configurabilă între 15 și 240 de minute, și poate expira mai devreme din cauza inactivității."
            ]
          },
          ...(googleAnalyticsId ? [{
            title: "Analiză de audiență (opțională)",
            content: [
              "Google Analytics 4 măsoară vizitele și anumite interacțiuni pentru statistici despre utilizarea site-ului. Îl încărcăm după acordul pentru analiză. Semnalul Global Privacy Control al browserului menține analiza oprită.",
              "_ga și _ga_<identificator> — cookie-uri pe domeniul site-ului, citite de Google Analytics, folosite pentru a distinge browserele și a menține informațiile despre sesiune. Le configurăm la 180 de zile. Configurația site-ului dezactivează stocarea și personalizarea pentru publicitate."
            ],
            links: [{ label: "Google — cookie-uri și tehnologii similare", href: "https://policies.google.com/technologies/cookies?hl=ro" }]
          }] : []),
          {
            title: "Google Maps (opțional)",
            content: [
              "Acordul pentru «Conținut extern» permite afișarea hărții Google Maps din subsol. Când harta se încarcă, browserul contactează Google și transmite date tehnice, inclusiv adresa IP. Poți deschide adresa și prin legătura directă în Google Maps, cu regulile de confidențialitate ale serviciului Google.",
              "Google poate accesa sau seta cookie-uri pe domeniile sale, în funcție de browser, contul Google și setările de confidențialitate. Exemple documentate de Google includ NID pentru preferințe (6 luni de la ultima utilizare), _Secure-ENID pentru preferințe (13 luni), SOCS pentru opțiunile de cookies (13 luni) și AEC pentru securitate (6 luni). Google controlează aceste cookie-uri și poate aplica alte durate în funcție de funcțiile folosite."
            ],
            links: [
              { label: "Google — lista cookie-urilor și duratele lor", href: "https://policies.google.com/technologies/cookies?hl=ro" },
              { label: "Google — politica de confidențialitate", href: "https://policies.google.com/privacy?hl=ro" }
            ]
          },
          {
            title: "Schimbarea opțiunilor",
            content: [
              "Redeschide «Preferințe cookies» și alege «Refuză opționalele» sau dezactivează individual funcția și salvează. La retragere, harta este închisă. Dacă analiza rula, site-ul oprește analiza și șterge cookie-urile de analiză accesibile pe domeniul său.",
              "Pentru a șterge cookie-urile setate pe domeniile Google, folosește setările de confidențialitate ale browserului. Retragerea oprește prelucrările viitoare pe baza acordului. Datele folosite legal înainte de retragere sunt tratate potrivit Politicii de confidențialitate."
            ]
          }
        ]}
      />
    </>
  );
}
