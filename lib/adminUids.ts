/**
 * Admin accounts (Ajay's own). Plain data with no imports, so both the
 * server (lib/access.ts) and the browser (the paywall gate in
 * lib/firebase/useRequireAccess.ts) can use it. Admins skip the paywall and
 * every limit.
 */
const ADMIN_UIDS = new Set<string>([
  "9kTcEuk008giUNnkk0Gji58RUhy1", // gridking111@gmail.com
]);

export function isAdminUid(uid: string): boolean {
  return ADMIN_UIDS.has(uid);
}
