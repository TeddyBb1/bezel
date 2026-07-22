import { Switch } from "bezel-ui";
import { CONTACT } from "../data";

export function SiteFooter({ light, onLightChange }: { light: boolean; onLightChange: (v: boolean) => void }) {
  return (
    <footer className="ng-footer">
      <div className="ng-container ng-footer__inner">
        <div className="ng-footer__brand">
          <a className="ng-brand" href="#top" aria-label="NG Rent — acasă">
            <span className="ng-brand__mark" aria-hidden="true">
              NG
            </span>
            <span className="ng-brand__word">RENT</span>
          </a>
          <p className="ng-footer__tag">Închirieri auto simple, rapide și transparente.</p>
          <label className="ng-footer__theme">
            <Switch checked={light} onCheckedChange={onLightChange} />
            <span>Temă deschisă</span>
          </label>
        </div>

        <nav className="ng-footer__col" aria-label="Explorează">
          <h4 className="ng-footer__title">Explorează</h4>
          <a href="#masini">Mașini</a>
          <a href="#cum-functioneaza">Cum funcționează</a>
          <a href="#avantaje">Avantaje</a>
          <a href="#contact">Contact</a>
        </nav>

        <nav className="ng-footer__col" aria-label="Contact">
          <h4 className="ng-footer__title">Contact</h4>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <span className="ng-footer__muted">{CONTACT.hours}</span>
        </nav>
      </div>

      <div className="ng-container ng-footer__bottom">
        <span>© 2026 NG Rent. Toate drepturile rezervate.</span>
        <span className="ng-footer__muted">Site demonstrativ construit cu sistemul de design Bezel.</span>
      </div>
    </footer>
  );
}
