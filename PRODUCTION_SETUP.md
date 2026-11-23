# Configurare producție

## 1. Variabile Vercel

Configurează în Vercel pentru mediul `Production`, apoi redeploy:

```env
NEXT_PUBLIC_SITE_URL=https://capitaleuropean.ro
CONTACT_WEBHOOK_URL=
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_FROM_EMAIL=Capital European <contact@capitaleuropean.ro>
CONTACT_TO_EMAIL=capitaleuropean.ro@gmail.com
PRIVACY_ENABLE_GA4=false
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GOOGLE_BUSINESS_URL=https://www.google.com/maps?cid=14253260384950460462
NEXT_PUBLIC_CONTACT_EMAIL=contact@capitaleuropean.ro
NEXT_PUBLIC_PHONE_DISPLAY=+40 753 527 110
NEXT_PUBLIC_PHONE_HREF=+40753527110
NEXT_PUBLIC_WHATSAPP_NUMBER=+40753527110
NEXT_PUBLIC_BUSINESS_ADDRESS=Mun. Satu Mare, Piața Soarelui, biroul nr. 1, bl. UU6, et. 3, ap. 9, 440221
NEXT_PUBLIC_WORKING_OFFICE=Seini, Piața Unirii nr. 2
NEXT_PUBLIC_SECONDARY_OFFICE=Cluj-Napoca, Strada Oltului nr. 1
NEXT_PUBLIC_BUSINESS_SCHEDULE=L-V · 10:00-18:00
NEXT_PUBLIC_FACEBOOK_URL=https://...
NEXT_PUBLIC_INSTAGRAM_URL=https://...
NEXT_PUBLIC_LINKEDIN_URL=https://...
NEXT_PUBLIC_LEGAL_ENTITY_NAME=1A BEST EVENTS SRL
NEXT_PUBLIC_REGISTRATION_NUMBER=J2017000108306
NEXT_PUBLIC_TAX_ID=RO37037033
NEXT_PUBLIC_REGISTERED_OFFICE=Mun. Satu Mare, Piața Soarelui, biroul nr. 1, bl. UU6, et. 3, ap. 9, 440221
```

Datele juridice și de contact de mai sus trebuie menținute identice cu informațiile oficiale ale companiei. `CONTACT_WEBHOOK_URL` este opțional, secret server-side și trebuie să fie HTTPS dacă este folosit. Pentru trimitere directă prin email, setează `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` și `CONTACT_TO_EMAIL`.

## 2. Contact

Formularul poate livra mesajele prin `CONTACT_WEBHOOK_URL`, dacă ai un endpoint HTTPS extern, sau direct prin Resend, dacă setezi `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` și `CONTACT_TO_EMAIL`. În producție este necesară și o conexiune PostgreSQL (`DATABASE_URL` sau `POSTGRES_URL`) pentru limita de solicitări comună tuturor instanțelor. Dacă stocarea nu este disponibilă, formularul răspunde temporar cu `503`, fără să ocolească protecția.

Webhook-ul primește JSON validat cu câmpurile `name`, `email`, `phone`, `organization`, `category`, `service`, `fundingProgram` și `message`. Câmpurile opționale necompletate sunt șiruri vide. Endpoint-ul trebuie să răspundă cu status `2xx` în maximum 8 secunde.

Aplicația nu păstrează conținutul solicitărilor într-un tabel propriu. În PostgreSQL, `capital_european_contact_attempts` păstrează o cheie derivată din IP, numărul de încercări și ora expirării. Contorul are o fereastră activă de 10 minute. Aplicația șterge intrările expirate la următoarea solicitare de contact eligibilă pentru limitare. Retenția copiilor de siguranță rămâne cea configurată la furnizorul bazei de date.

Când este configurat Resend Receiving, `/api/email/inbound` verifică semnătura evenimentului și destinatarul aprobat. Apoi preia corpul și atașamentele de la Resend și le redirecționează către `INBOUND_FORWARD_TO` sau, dacă lipsește, către `CONTACT_TO_EMAIL`. Confirmă că destinatarii sunt mailbox-uri autorizate ale operatorului.

Verifică în conturi furnizorul de email, lista destinatarilor, contractele de prelucrare, transferurile internaționale și retenția din mailbox, din backupuri și din logurile furnizorilor. La Resend, alege dezactivarea urmăririi deschiderilor și clicurilor pentru domeniul folosit la corespondența de serviciu dacă aceste opțiuni apar active. Documentația Resend indică stocare în SUA și retenție de 30 de zile pentru emailuri și loguri în planurile Free, Pro și Scale. Planul Enterprise are retenție configurabilă. [Resend GDPR](https://resend.com/security/gdpr/) · [Vercel Runtime Logs](https://vercel.com/docs/logs/runtime) · [Vercel DPA](https://vercel.com/legal/dpa)

## 3. Indexare

- Google Search Console: adaugă proprietatea pentru `NEXT_PUBLIC_SITE_URL`, apoi trimite `https://capitaleuropean.ro/sitemap.xml`.
- Bing Webmaster Tools: adaugă același domeniu și același sitemap.
- Verifică `https://domeniul-real.ro/robots.txt` și `https://domeniul-real.ro/sitemap.xml` după deploy.
- Testează paginile importante în Rich Results Test și PageSpeed Insights.

Documentație oficială:

- Search Console: https://support.google.com/webmasters/answer/34592
- Trimitere sitemap Google: https://support.google.com/webmasters/answer/7451001
- Bing sitemap: https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed
- Rich Results Test: https://developers.google.com/search/docs/appearance/structured-data
- PageSpeed Insights: https://developers.google.com/speed/docs/insights/v5/about

## 4. Măsurare și consimțământ

- GA4 este dezactivat implicit. Activează `PRIVACY_ENABLE_GA4=true` și configurează `NEXT_PUBLIC_GA_ID` la build și în runtime numai după verificarea contului, a contractului de prelucrare și a transferurilor aplicabile. Verifică și actualizează politica publică de confidențialitate cu informațiile confirmate despre destinatari, transferuri și retenție.
- În fluxul Web, dezactivează Enhanced Measurement, detectarea automată de evenimente, colectarea datelor furnizate de utilizatori, măsurarea între domenii, Google Signals și legăturile cu produse publicitare. Folosește redactarea emailurilor și a parametrilor URL drept protecție suplimentară și configurează retenția datelor la nivel de utilizator și eveniment. [Setările Google tag](https://support.google.com/analytics/answer/12131703) · [Enhanced Measurement](https://support.google.com/analytics/answer/9216061) · [Redactarea datelor](https://support.google.com/analytics/answer/13544947) · [Retenție](https://support.google.com/analytics/answer/7667196)
- Aplicația folosește Consent Mode de bază. Scriptul GA4 pornește după acordul de analiză, cu publicitatea dezactivată. Global Privacy Control oprește analiza. Integrarea GTM și Microsoft Clarity a fost eliminată din aplicație. [Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)
- Harta Google are categoria „Conținut extern”. Se încarcă lângă zona de subsol după acordul pentru hartă și este scoasă din pagină la retragere. Verifică opțiunile de refuz și retragere în două file după actualizarea producției.

## 5. Prezență locală

Creează sau revendică Google Business Profile numai cu date reale și verificabile. Folosește aceeași denumire, adresă, telefon și adresă web ca pe site.

Secțiunea de recenzii trimite vizitatorii direct la Google Business Profile. Configurează linkul în `NEXT_PUBLIC_GOOGLE_BUSINESS_URL`.

Documentație: https://support.google.com/business/answer/2911778

## 6. Administrare și stocare

În `Production`, configurează server-side `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET` și conexiunea PostgreSQL. Hash-ul are forma `scrypt:<salt hex 32 caractere>:<digest hex 128 caractere>`, derivat cu `N=131072`, `r=8`, `p=1`, lungime 64 bytes. `ADMIN_PASSWORD` rămâne o opțiune de compatibilitate numai când hash-ul lipsește; nu configura un hash invalid peste o parolă validă.

Sesiunile sunt stocate în PostgreSQL, expiră implicit după 60 de minute și după 15 minute fără activitate. Deconectarea revocă sesiunea curentă. `ADMIN_SESSION_SECRET` este folosit pentru pseudonimizarea cheilor de limitare la autentificare. Nicio parolă, conexiune sau cheie nu primește prefixul `NEXT_PUBLIC_` și nu intră în repository.

Înregistrările sesiunilor expirate sau revocate se șterg din tabela activă la crearea unei sesiuni noi. Contoarele anti-abuz pentru autentificare folosesc o cheie pseudonimizată derivată din IP și o fereastră de 15 minute. Intrările expirate sunt șterse la o autentificare ulterioară care verifică limita. Documentează separat retenția copiilor de siguranță la furnizor.

Catalogul existent este gestionat din Admin, nu sincronizat automat cu seed-ul la fiecare vizită. Salvarea respinge modificările bazate pe o versiune veche, iar sursele noi sau schimbate trebuie să aparțină autorităților oficiale. Păstrează separat ghidurile finale, consultările, legislația și documentația istorică. Fă un backup înainte de actualizările în masă și verifică restaurarea bazei de date.

Pentru upload, configurează `BLOB_STORE_ID` cu identitatea Vercel sau `BLOB_READ_WRITE_TOKEN`. Sunt acceptate numai imagini decodabile, re-encodate înainte de publicare, maximum 3 MB. Variabilele schimbate în Vercel devin active după un deployment nou.
