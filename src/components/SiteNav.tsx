import { Button } from "bezel-ui";
import { CONTACT } from "../data";

export function SiteNav({ onReserve }: { onReserve: () => void }) {
  return (
    <header className="ng-nav">
      <div className="ng-container ng-nav__inner">
        <a className="ng-brand" href="#top" aria-label="NG Rent — acasă">
          <span className="ng-brand__mark" aria-hidden="true">
            NG
          </span>
          <span className="ng-brand__word">RENT</span>
        </a>

        <nav className="ng-nav__links" aria-label="Navigație principală">
          <a href="#masini">Mașini</a>
          <a href="#cum-functioneaza">Cum funcționează</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="ng-nav__actions">
          <a className="ng-nav__phone" href={CONTACT.phoneHref}>
            <span className="ng-nav__phone-label">Sună acum</span>
            <span className="ng-nav__phone-num">{CONTACT.phone}</span>
          </a>
          <Button variant="primary" onClick={onReserve}>
            Rezervă
          </Button>
        </div>
      </div>
    </header>
  );
}
