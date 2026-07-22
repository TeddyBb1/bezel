import { STEPS } from "../data";

export function HowItWorks() {
  return (
    <section className="ng-section ng-section--alt" id="cum-functioneaza">
      <div className="ng-container">
        <div className="ng-section__head">
          <div>
            <p className="ng-eyebrow">Cum funcționează</p>
            <h2 className="ng-section__title">Trei pași până pleci la drum</h2>
            <p className="ng-section__lead">Fără birocrație, fără surprize. Alegi, stabilim, semnezi.</p>
          </div>
        </div>

        <ol className="ng-steps">
          {STEPS.map((step) => (
            <li key={step.n} className="ng-step">
              <span className="ng-step__n">{step.n}</span>
              <h3 className="ng-step__title">{step.title}</h3>
              <p className="ng-step__body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
