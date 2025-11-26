export class UsersService {
  users: {
    id: number;
    name: string;
    age: number;
    gender: string;
    isActive: boolean;
  }[] = [
    { id: 1, name: 'Mario', age: 30, gender: 'male', isActive: true },
    { id: 2, name: 'Luigi', age: 34, gender: 'male', isActive: false },
    { id: 3, name: 'Peach', age: 29, gender: 'female', isActive: true },
    { id: 4, name: 'Yoshi', age: 22, gender: 'male', isActive: true },
    { id: 5, name: 'Daisy', age: 21, gender: 'female', isActive: false },
    { id: 6, name: 'Toad', age: 25, gender: 'male', isActive: true },
  ];

  getAllUsers() {
    return this.users;
  }

  getUserById(id: number) {
    return this.users.find((user) => user.id === id);
  }

  createUser(user: {
    id: number;
    name: string;
    age: number;
    gender: string;
    isActive: boolean;
  }) {
    this.users.push(user);
  }
}
