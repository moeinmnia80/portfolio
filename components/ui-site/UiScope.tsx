import type { ReactNode } from "react";

/**
 * Puts everything inside on the site skin of @moeinmnia/ui (components/ui-site/site-skin.css). `display: contents`
 * keeps it out of the layout; the attributes only carry the tokens down to the docs chrome and its overlays.
 */
export function UiScope({ children }: { children: ReactNode }) {
  return (
    <div data-ui-skin="site" data-ui-theme="dark" data-ui-shape="sharp" className="contents">
      {children}
    </div>
  );
}
