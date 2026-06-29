export let users = [
  { email: 'user@example.com', password: 'password123' },
  { email: 'admin@example.com', password: 'adminpassword' },
];

export const setUsers = (updated: typeof users) => {
  users = updated;
};
