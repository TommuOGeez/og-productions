
/**
 * Backwards compatibility between clean path URLs and the original hash routes.
 *
 * - /merch/            -> /merch/#/merch
 * - /ebike/services    -> /ebike/services/#/ebike/services
 * - /#/merch           -> unchanged (old links keep working)
 * - /merch/#/merch/catalog -> the hash wins
 */
export const CLEAN_ROUTES = [
  "/merch",
  "/merch/catalog",
  "/merch/about",
  "/merch/contact",
  "/ebike",
  "/ebike/services",
  "/ebike/about",
  "/ebike/contact",
  "/shops",
] as const;

export function syncCleanPathToHash(): void {
  const { pathname, hash, search } = window.location;
  if (hash.startsWith("#/")) return;
  const path = pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "");
  if (path === "") return;
  if (!(CLEAN_ROUTES as readonly string[]).includes(path)) return;
  const anchor = hash && hash !== "#" ? hash : "";
  window.history.replaceState(null, "", path + "/" + search + "#" + path + anchor);
}
