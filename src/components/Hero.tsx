import { useState } from "react";
import { Button, DateRangeField, KpiTile, Label, Select } from "bezel-ui";
import type { FleetTag } from "../data";

const HERO_STATS: { label: string; value: string }[] = [
  { label: "Modele în flotă", value: "8" },
  { label: "Preț de pornire", value: "35 lei" },
  { label: "Costuri ascunse", value: "0" },
  { label: "Disponibili", value: "7 zile" },
];

export function Hero({ onSearch }: { onSearch: (tag: "toate" | FleetTag) => void }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [type, setType] = useState<"toate" | FleetTag>("toate");

  return (
    <section className="ng-hero" id="top">
      <div className="ng-container ng-hero__inner">
        <div className="ng-hero__copy">
          <p className="ng-eyebrow">Închirieri auto · rideshare & uz personal</p>
          <h1 className="ng-hero__title">
            Mașina potrivită pentru <span className="ng-hero__accent">Uber, Bolt</span> sau drumurile tale.
          </h1>
          <p className="ng-hero__lead">
            Închiriere simplă, rapidă și transparentă. Contract și asigurare incluse, consum mic, costuri reduse și
            asistență permanentă.
          </p>

          <div className="ng-booking" role="search">
            <div className="ng-booking__field">
              <Label engraved htmlFor="hero-range">
                Perioada
              </Label>
              <DateRangeField from={from} to={to} onFromChange={setFrom} onToChange={setTo} idFrom="hero-range" />
            </div>
            <div className="ng-booking__field">
              <Label engraved htmlFor="hero-type">
                Tip mașină
              </Label>
              <Select
                id="hero-type"
                value={type}
                onChange={(e) => setType(e.target.value as "toate" | FleetTag)}
              >
                <option value="toate">Toate mașinile</option>
                <option value="hibrid">Hibrid</option>
                <option value="rideshare">Pentru rideshare</option>
                <option value="economic">Economic</option>
                <option value="scuter">Scuter</option>
              </Select>
            </div>
            <Button variant="primary" onClick={() => onSearch(type)}>
              Vezi disponibilitatea
            </Button>
          </div>
        </div>

        <div className="ng-hero__stats" aria-label="Pe scurt">
          {HERO_STATS.map((s) => (
            <KpiTile key={s.label} label={s.label} value={s.value} />
          ))}
        </div>
      </div>
    </section>
  );
}
