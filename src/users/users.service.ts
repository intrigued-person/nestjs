import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    private users = [
        {
            "id": 1,
            "name": "shakeel",
            "role": "INTERN"
        },
        {
            "id": 2,
            "name": "ahmed",
            "role": "ENGINEER"
        },
        {
            "id": 3,
            "name": "shakeel ahmed",
            "role": "ADMIN"
        }
    ]

    findAll(role?: 'INTERN' | 'ADMIN' | 'ENGINEER') {
        if (role) {
            return this.users.filter(user => user.role === role)
        }

        return this.users

    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id)
        return user
    }

    create(user: { name: string, role: 'INTERN' | 'ADMIN' | 'ENGINEER' }) {
        const userId = [...this.users].sort((a, b) => b.id - a.id);
        const newUser = {
            id: userId[0].id + 1,
            ...user
        }
        this.users.push(newUser);
        return newUser;
    }

    update(id: number, updateUser: { name: string, role: 'INTERN' | 'ADMIN' | 'ENGINEER' }) {
        this.users = this.users.map(user => {
            if (user.id == id) {
                return { ...user, ...updateUser }
            }
            return user;
        })

        return this.findOne(id);
    }

    delete(id: number) {
        const removedUser = this.findOne(id);

        this.users = this.users.filter(user => user.id != id);
        return removedUser;
    }
}

