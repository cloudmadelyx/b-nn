# Bønnetider Kristiansand (Vercel)

PWA med pushvarsler som kommer også når appen er lukket.

## Oppsett
1. Legg mappen på GitHub og importer prosjektet i Vercel (Framework: Other). Ingen build-kommando.
2. Vercel > Storage > Marketplace > **Upstash Redis**, koble til prosjektet (setter miljøvariablene automatisk).
3. Lag VAPID-nøkler: `npx web-push generate-vapid-keys`
4. Legg inn miljøvariabler i Vercel: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_EMAIL` (din e-post), `CRON_SECRET` (vilkårlig lang tekst). Deploy på nytt.
5. **Klokke som kjører hvert minutt.** Vercel Hobby tillater bare cron én gang per dag, så bruk gratis cron-job.org: lag en jobb hvert minutt mot `https://DITT-DOMENE.vercel.app/api/cron?secret=CRON_SECRET`.
   På Vercel Pro kan du i stedet legge `"crons":[{"path":"/api/cron","schedule":"* * * * *"}]` i vercel.json.
6. Åpne appen, trykk «Slå på varsler» og «Send testvarsel».

**iPhone:** legg appen på Hjem-skjermen først (Del > Legg til på Hjem-skjerm), og slå på varsler derfra. Krever iOS 16.4 eller nyere.

## Ny måned
`node scripts/add-month.js data/NY-FIL.csv`, deretter commit og deploy.
