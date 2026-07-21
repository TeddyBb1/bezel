/**
 * Breadcrumbs — location trail; the last item is the current page and
 * is inert. Sits above PageHeader, nowhere else.
 *
 * When NOT to use: hierarchies of one level (nothing to climb);
 * as a step indicator (Stepper); more than ~4 levels — fix the IA,
 * not the trail.
 */
import { Fragment } from "react";
import { Icon } from "./Icon";
import "./breadcrumbs.css";

export interface Crumb {
  label: string;
  onNavigate?: () => void;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bz-breadcrumbs">
      <ol>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={`${item.label}-${i}`}>
              <li>
                {last ? (
                  <span className="bz-breadcrumbs__current" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <button type="button" className="bz-breadcrumbs__link" onClick={item.onNavigate}>
                    {item.label}
                  </button>
                )}
                {!last && (
                  <span className="bz-breadcrumbs__sep" aria-hidden="true">
                    <Icon name="chevron-right" />
                  </span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
