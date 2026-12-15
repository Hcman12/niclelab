/**
 * One place for analytics. Nothing leaves the browser unless a provider is
 * switched on in src/data/site.ts. To add another tool, listen for `nicle:track`.
 * Events: page_view, click, product, demo_replay, form_submit, form_error.
 * Never put names, emails or message text in `props`.
 */
type Props = Record<string, string>;
declare global {
  interface Window { plausible?: (event: string, o?: { props: Props }) => void }
}

export function track(event: string, props: Props = {}) {
  dispatchEvent(new CustomEvent('nicle:track', { detail: { event, props } }));
  // Plausible records page views by itself.
  if (event !== 'page_view') window.plausible?.(event, { props });
}
