
import { EntityManager } from "typeorm"
import { User } from "../entities/User"
import { UserRepository } from "./UserRepository"
import { getMockEntityManager } from "../__mocks__/mockEntityManager.mock"


describe('UserRepository', () => {
    let useRepository: UserRepository
    let managerMock: Partial<EntityManager>

    const  mockUser:User = {
        id_user: '12345678-1234-1234-1234-123456789012',
        name: 'Matias',
        email: 'matias@example.com',
        password: 'password123'
    }

    beforeAll(async () => {
        managerMock = await getMockEntityManager({})
        useRepository = new UserRepository(managerMock as EntityManager)
    })


    it('Deve cadastrar um novo usuário no banco de dados', async () => {
        const response = await useRepository.createUser(mockUser)
        expect(managerMock.save).toHaveBeenCalled()
    })
})


