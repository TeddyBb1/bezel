import { EmptyState, SegmentedControl } from "bezel-ui";
import { FLEET, FLEET_FILTERS, type Car, type FleetTag } from "../data";
import { CarCard } from "./CarCard";

interface FleetSectionProps {
  filter: "toate" | FleetTag;
  onFilter: (id: "toate" | FleetTag) => void;
  onReserve: (car: Car) => void;
}

export function FleetSection({ filter, onFilter, onReserve }: FleetSectionProps) {
  const cars = filter === "toate" ? FLEET : FLEET.filter((c) => c.tags.includes(filter));

  return (
    <section className="ng-section" id="masini">
      <div className="ng-container">
        <div className="ng-section__head">
          <div>
            <p className="ng-eyebrow">Flota</p>
            <h2 className="ng-section__title">Alege mașina potrivită</h2>
            <p className="ng-section__lead">
              Opt modele întreținute, de la scutere economice la hibride Toyota. Prețuri clare, pe zi.
            </p>
          </div>
          <SegmentedControl
            options={FLEET_FILTERS.map((f) => ({ value: f.id, label: f.label }))}
            value={filter}
            onValueChange={(v) => onFilter(v as "toate" | FleetTag)}
            aria-label="Filtrează flota"
          />
        </div>

        {cars.length > 0 ? (
          <div className="ng-fleet-grid">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} onReserve={onReserve} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Niciun model în această categorie"
            description="Încearcă alt filtru sau vezi toată flota."
          />
        )}
      </div>
    </section>
  );
}
