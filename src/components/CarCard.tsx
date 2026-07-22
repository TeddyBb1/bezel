import { Badge, Button, KeyValue, Panel } from "bezel-ui";
import type { Car } from "../data";
import { CarSilhouette } from "./CarSilhouette";

export function CarCard({ car, onReserve }: { car: Car; onReserve: (car: Car) => void }) {
  return (
    <Panel flush className="ng-card">
      <div className="ng-card__media">
        <CarSilhouette shape={car.shape} className="ng-card__art" />
        <div className="ng-card__badge">
          <Badge tone={car.available ? "ok" : "caution"}>{car.available ? "Disponibil" : "Rezervat"}</Badge>
        </div>
      </div>

      <div className="ng-card__body">
        <div className="ng-card__head">
          <h3 className="ng-card__name">
            {car.make} {car.model}
          </h3>
          <span className="ng-card__years">{car.years}</span>
        </div>
        <p className="ng-card__note">{car.note}</p>
        <KeyValue
          items={[
            { key: "trans", label: "Transmisie", value: car.transmission },
            { key: "fuel", label: "Combustibil", value: car.fuel },
            { key: "seats", label: "Locuri", value: car.seats, mono: true },
          ]}
        />
      </div>

      <div className="ng-card__foot">
        <div className="ng-price">
          <span className="ng-price__val">{car.pricePerDay} lei</span>
          <span className="ng-price__unit">/ zi</span>
        </div>
        <Button variant="primary" disabled={!car.available} onClick={() => onReserve(car)}>
          {car.available ? "Rezervă" : "Indisponibil"}
        </Button>
      </div>
    </Panel>
  );
}
