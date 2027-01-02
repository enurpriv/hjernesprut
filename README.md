# Hjernesprut

Planlegg noe fra scratch som et **rundt hjernekart**, for eksempel julen. Det du skal planlegge står i midten, og greinene (mat, gaver, pynt, husstell …) vokser ut rundt. Hvert punkt kan ha **ansvarlig** og **dato**, og kan krysses av som ferdig.

**Adresse:** https://enurpriv.github.io/hjernesprut/
**Delekopi (for andre):** https://hjernesprut.enurr.workers.dev, oppdateres automatisk fra GitHub
**Versjon:** 1.7 (står nederst i «?»-vinduet)

## Slik virker det
**Tomt startbilde:** en ny plan er tom, med «Hva planlegger du?» i midten og stiplede streker som viser hvor greinene kommer. Trykk 🎤 og si det, f.eks. «Julen». Det første du sier blir midten, og hver pause etterpå blir en ny grein. «Direktiv ny plan» gir et nytt, tomt kart (navnet kan sies rett etter). Det finnes ikke lenger noe juleeksempel.

**Rett på kartet (standard):** trykk 🎤 og bygg kartet med stemmen mens du ser det vokse. «Sett grein Loft» lager en grein fra midten og gjør den aktiv (den får en lysende ring). Alt du sier etterpå blir punkter under den, ett per pause. «Sett under Stue» går til en grein du har (den som ligner mest), eller lager den. «Sett opp» og «sett midten» går tilbake. «Sett ansvarlig Kari» og «sett dato 22. desember» gjelder punktet du sa sist. «Direktiv slett siste» fjerner siste punkt. Trykk **Rydd med Claude** når du tror du er ferdig, lim svaret tilbake og fortsett.

**Fritt til Claude:** snakk helt fritt, og la Claude sortere alt:

1. **Innspill:** Trykk på mikrofonen og si alt du kommer på, rotete og i hvilken som helst rekkefølge. Talekoden er kopiert fra Diktafon («Sett komma», «Direktiv pause» osv.). Hver pause gir en ny linje. «Sett overskrift Mat» styrer at det du sier etterpå havner under greinen Mat. «Direktiv tittel …» gir planen nytt navn, og «Direktiv ny plan Hytteturen» starter en ny plan. Er et navn eller en overskrift over 80 tegn, kan du velge Forkort, Flytt resten til innspillene eller Behold.
2. **Kopier til Claude:** Appen kopierer en ferdig instruks, planen slik den er nå og de nye innspillene. Lim det inn i Claude.
3. **Claude rydder:** Claude plasserer hvert innspill på riktig grein, finner ansvarlig (@Navn) og dato (dd.mm), og svarer med hele planen som en innrykket liste.
4. **Lim inn fra Claude:** Appen tegner hjernekartet og prosjektoversikten på nytt. Angre finnes hvis noe ble feil.

Du kan også endre alt direkte i kartet: trykk på et punkt for å endre tekst, ansvarlig, dato, ferdig, flytte, legge til underpunkter eller slette.

## Språk
Du kan snakke **norsk, svensk eller dansk**, som i Diktafon. Trykk på flagget ved navnet på planen. Hver plan husker sitt språk, og nye planer får det du valgte sist. Svenske og danske kommandoer: «sätt gren …», «sätt ansvarig …», «sätt datum …», «Direktiv radera sista» / «sæt gren …», «sæt ansvarlig …», «sæt dato …», «Direktiv slet sidste». De norske kommandoene virker alltid. Claude får beskjed om å skrive planen på samme språk. Skjermtekstene er på norsk.

## Hjelp
Den gule **?**-knappen øverst til høyre åpner hjelpen i faner: Kom i gang, Kartet, Snakke inn, Claude, Språk, Lagre, Tips og feil, Personvern, Hvem står bak?. Nederst står knappen «💬 Gi tilbakemelding» (feil, forslag, ros eller annet, med frivillig e-post, sendes til en egen mottaker og blir en sak i et privat repo) og «Et Enur-program · versjon 1.6». Tannhjulet har innstillingene, og listeknappen viser alle talekommandoene (med knapper for norsk, svensk og dansk).

## Visninger
- **Kart:** rundt hjernekart med fargede greiner, zoom og dra, brett sammen greiner, lagre som bilde.
- **Oversikt:** prosjektoversikt laget av samme innhold. Sorter som i kartet, etter dato eller etter ansvarlig, filtrer på person, fremdrift per grein. Datoer som nærmer seg eller er passert får farge.
- **Innspill:** tale til tekst. På PC og Fold åpen vises den alltid til høyre.

## Lagring
Planene lagres i nettleseren. For å fortsette på en annen maskin: trykk 💾 → «Lagre på Google Disk» (på mobil velger du Disk i delemenyen), og på PC: 💾 → «Åpne fil». Fila er vanlig tekst i samme format som Claude bruker:

```
Julen
  Julaftenmat
    Ribbe @Kari 23.12
    Surkål ✓
```

## Filer
- `index.html` – hele appen
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` – gjør at den kan installeres som app
- `.github/workflows/del-cloudflare.yml` – lager en ren delekopi (uten README og uten spor av GitHub) og legger den ut på Cloudflare hver gang appen endres

## Status
Versjon 1.7 (2.1.2027): hjelpevinduet er bredere på PC, og fanene går over flere linjer, så alle er synlige på både PC og mobil.

Versjon 1.6 (30.12.2026): ny hjelpefane «Hvem står bak?», med lenke til Enurs verksted.

Versjon 1.5 (30.12.2026): «Hvem har laget dette?» nederst i hjelpefanen «Personvern».

Versjon 1.4 (29.12.2026): 👍 tommel opp ved siden av tilbakemeldingsknappen under «?». Bare programnavnet sendes, og nettleseren husker at den er gitt.

Laget 20.12.2026. Versjon 1.0 (25.12.2026): standardpakken (versjonsnummer, gul «?»-hjelp med signatur, ingen spor av GitHub eller navn), svensk og dansk, og automatisk delekopi på Cloudflare. Versjon 1.1: tomt startbilde i stedet for juleeksempelet, og planen kan startes muntlig. Versjon 1.3 (27.12.2026): knapp for tilbakemelding og hjelpefane «Personvern».

**Senere muligheter (ikke bestilt):** automatisk lagring og henting fra Google Disk (krever Google-innlogging), datoer inn i Google Kalender, dra punkter med fingeren for å flytte dem.

## Besøkstelling (fra versjon 1.2)
Bare delekopien teller besøk, med Cloudflare Web Analytics (sidevisninger, land og type enhet, ikke hvem).
Jobben `.github/workflows/del-cloudflare.yml` setter inn kodelinjen og et avsnitt under «Personvern» i hjelpen der `index.html` har merkene `telling-hjelp` og `telling-kode`.
Adressen på GitHub teller ingenting. Tom `TELLEKODE` i jobben slår tellingen av.
