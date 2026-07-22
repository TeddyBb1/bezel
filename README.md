<div align="center">

# NG Rent × Bezel

### Un site real de închirieri auto, construit integral pe sistemul de design [Bezel](https://github.com/TeddyBb1/bezel).

*Warm graphite, etichete gravate, un singur accent portocaliu — pe un caz din lumea reală.*

![NG Rent — hero](docs/media/01-hero.jpg)

</div>

---

Acest branch trăiește în repo-ul **Bezel** și demonstrează sistemul folosit de
un consumator: un site public pentru o firmă de închirieri auto (rideshare
Uber/Bolt + uz personal), reconstruit după structura de pe
[ngrent.ro](https://ngrent.ro).

Nimic din CSS-ul scris aici nu inventează culori sau dimensiuni — totul stă pe
tokenii semantici Bezel (`--bz-*`). Accentul portocaliu apare **doar pe
acțiuni** (butoane), prețurile sunt mono, etichetele sunt gravate, iar
disponibilitatea e o „lampă" de stare. Identitatea vine din sistem, nu din
pagină.

## Funcționalități

### Flota — 8 modele, siluete desenate în casă

Fiecare mașină e un card cu bezel edge: siluetă SVG proprie (în stilul
glifelor Bezel, fără poze externe), lampă de disponibilitate, specificații și
preț mono pe zi. Filtru live pe categorii (Toate / Hibrid / Rideshare /
Economic / Scuter).

![Flota](docs/media/02-fleet.jpg)

### Rezervare — drawer cu total calculat live

Apeși „Rezervă" pe orice mașină și se deschide un drawer (`<dialog>` nativ:
focus trap, Esc, top layer). Alegi perioada, completezi datele, iar **totalul
se calculează în timp real** (`6 zile × 100 lei = 600 lei`). Validare cu mesaje
inline, confirmare prin toast.

![Rezervare cu total](docs/media/03-booking.jpg)

### Avantaje & contact

Șase avantaje cu iconițe recesate, plus o secțiune de contact cu datele reale
și un formular „cere ofertă" (nume, telefon, mașină, mesaj) cu validare.

![Avantaje și contact](docs/media/04-features-contact.jpg)

### Temă deschisă — derivată, nu redesenată

Un singur comutator (`<html data-bz-theme="light">`) și tot site-ul trece pe
tema deschisă — hârtie caldă, well-uri încă recesate, contrast AA păstrat.
Aceleași componente, zero cod în plus.

![Temă deschisă](docs/media/05-light.jpg)

## Rulare

```bash
npm install        # instalează bezel-ui din tarball-ul local commis în branch
npm run dev        # http://localhost:5173
npm run build      # tsc strict + vite → dist/
```

## Cum e legat de Bezel

- Consumă pachetul **`bezel-ui`** (build-ul bibliotecii din branch-ul `main`),
  livrat aici ca `bezel-ui-0.3.0.tgz` ca branch-ul să fie auto-suficient.
- Toate componentele (Panel, KpiTile, Drawer, SegmentedControl, DateRangeField,
  Toast, FormField…) și toți tokenii vin din sistem.
- `src/site.css` folosește **doar** `--bz-*`; spacing-ul de marketing e compus
  ca multipli ai scării de 6 pași a lui Bezel.

Ca să regenerezi pachetul după o schimbare în Bezel, pe `main`:

```bash
npm run build:lib && npm pack     # produce bezel-ui-0.3.0.tgz
```

apoi copiază-l peste cel din acest branch și `npm install`.

## Structură

```
src/
  main.tsx            fonturi Plex + bezel-ui/styles.css + ToastProvider
  App.tsx             compoziția paginii (temă, filtru, rezervare)
  site.css            layout — DOAR tokeni Bezel, zero culori literale
  data.ts             flota, contact, pași, avantaje
  components/         SiteNav · Hero · FleetSection · CarCard · HowItWorks ·
                      WhyUs · ContactSection · BookingDrawer · SiteFooter ·
                      CarSilhouette (siluete SVG) · FeatureIcon
docs/media/           capturile din README
```

---

<div align="center">

Branch demonstrativ. „NG Rent", datele de contact și prețurile reproduc oferta
publică de pe [ngrent.ro](https://ngrent.ro) pentru a arăta Bezel pe un caz real.

**← înapoi la biblioteca [Bezel](https://github.com/TeddyBb1/bezel/tree/main)**

</div>
