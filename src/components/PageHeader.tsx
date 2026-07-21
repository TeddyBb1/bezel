/**
 * PageHeader — page title, optional description, actions, and a toolbar
 * row for filters. One per page, at the top. The primary Button on a
 * page belongs here, in `actions`.
 *
 * When NOT to use: section headings inside the page (Panel title);
 * more than once per view.
 */
import type { ReactNode } from "react";
import "./pageheader.css";

export interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  /** Filter row rendered under the title row. */
  toolbar?: ReactNode;
}

export function PageHeader({ title, description, actions, toolbar }: PageHeaderProps) {
  return (
    <div className="bz-page-header">
      <div className="bz-page-header__row">
        <div>
          <h1 className="bz-page-header__title">{title}</h1>
          {description != null && <p className="bz-page-header__description">{description}</p>}
        </div>
        {actions != null && <div className="bz-page-header__actions">{actions}</div>}
      </div>
      {toolbar != null && <div className="bz-page-header__toolbar">{toolbar}</div>}
    </div>
  );
}
