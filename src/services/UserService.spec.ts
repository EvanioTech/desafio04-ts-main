
import { UserService } from "./UserService";

jest.mock('../repositories/UserRepository')
jest.mock('../database', () => {
    intialize: jest.fn()
})

const mockUserRepository = require('../repositories/UserRepository')

describe('UserService', () => {
    const userService = new UserService(mockUserRepository)

    it('Deve cadastrar um novo usuário', async () => {
        mockUserRepository.createUser = jest.fn().mockImplementation(() => Promise.resolve(
            {id_user: '123456',
                 name: 'Matias',
                  email: 'matias@test.com',
                   password: 'password'}
        ))

       const response = await userService.createUser('Matias', 'matias@test.com', 'password')
      expect(mockUserRepository.createUser).toHaveBeenCalled()
      expect(response).toEqual({id_user: '123456', 
        name: 'Matias',
         email: 'matias@test.com',
          password: 'password'})
    })
})

