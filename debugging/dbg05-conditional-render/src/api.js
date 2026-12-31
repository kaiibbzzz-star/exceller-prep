// Profile data for the account page. Treat this file as read-only.
// TODO: fetch the avatar too.
export function fetchProfile() {
  return Promise.resolve({ name: 'Jayanth', plan: 'Pro' });
}
