import { EntityManager } from 'typeorm'
import { AppDataSource } from '../database'
import { User } from '../entities/User'



export class UserRepository {
    private manager: EntityManager

    constructor(
        manager = AppDataSource.manager
    ) {
        this.manager = manager
    }

    createUser = async (user: User): Promise<User> => {
        return this.manager.save(user)
    }

    getUser = async (id_user: string): Promise<User | null> => {
        return this.manager.findOne(User, { 
            where: {
                id_user: id_user
            }
        })
    }
}