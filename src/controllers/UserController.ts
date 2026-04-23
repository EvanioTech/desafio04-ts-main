import { Request, Response } from 'express'
import { UserService } from '../services/UserService'

export class UserController {
    userService: UserService

    constructor(
        userService = new UserService()
    ){
        this.userService = userService
    }

    createUser = (request: Request, response: Response): Response => {
        const user = request.body

        if(!user.name){
            return response.status(400).json({ message: 'Name is required' })
        }

        if(!user.email){
            return response.status(400).json({ message: 'Email is required' })
        }

        this.userService.createUser(user.name, user.email)
        return response.status(201).json({ message: 'Usuário criado'})
    }

    getAllUsers = (request: Request, response: Response) => {
        const users = this.userService.getAllUsers()
        return response.status(200).json({ users })
    }

    deleteUser = (request: Request, response: Response): Response => {
        const { email } = request.params

        if(!email){
            return response.status(400).json({ message: 'Email is required' })
        }

        const deletedUser = this.userService.deleteUser(email)

        if(!deletedUser){
            return response.status(404).json({ message: 'User not found' })
        }

        return response.status(200).json({ message: 'Usuário deletado' })
    }
}
