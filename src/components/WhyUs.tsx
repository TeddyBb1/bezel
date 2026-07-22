import { FEATURES } from "../data";
import { FeatureIcon } from "./FeatureIcon";

export function WhyUs() {
  return (
    <section className="ng-section" id="avantaje">
      <div className="ng-container">
        <div className="ng-section__head">
          <div>
            <p className="ng-eyebrow">De ce NG Rent</p>
            <h2 className="ng-section__title">Închiriere fără bătăi de cap</h2>
            <p className="ng-section__lead">
              Flotă practică, consum bun, costuri reduse și asistență permanentă — totul într-un contract clar.
            </p>
          </div>
        </div>

        <div className="ng-feature-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="ng-feature">
              <span className="ng-feature__icon" aria-hidden="true">
                <FeatureIcon name={f.icon} />
              </span>
              <h3 className="ng-feature__title">{f.title}</h3>
              <p className="ng-feature__body">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
