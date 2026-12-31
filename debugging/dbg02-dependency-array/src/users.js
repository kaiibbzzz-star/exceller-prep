// Data for the team directory. Treat this file as read-only.
export const teamMembers = [
  { id: 1, name: 'Asha', role: 'Frontend Developer' },
  { id: 2, name: 'Ravi', role: 'Backend Developer' },
  { id: 3, name: 'Meera', role: 'QA Engineer' },
];

// TODO: add a search box for the team list.
export function formatName(member) {
  return member.name.toUpperCase();
}

// Small delay to simulate a network call.
export function fetchUser(id) {
  const user = teamMembers.find((member) => member.id === id);
  return new Promise((resolve) => {
    setTimeout(() => resolve(user), 10);
  });
}
