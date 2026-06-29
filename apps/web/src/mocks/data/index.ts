import { users, setUsers } from './users';

export const data = {
  get users() {
    return users;
  },
  set users(value) {
    setUsers(value);
  },
};
