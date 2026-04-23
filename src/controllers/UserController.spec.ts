import { UserController } from "./UserController";
import { UserService } from '../services/UserService'
import { Request } from 'express'
import { makeMockResponse } from "../__mocks__/mockResponse.mock";

describe('UserController', () => {
    const mockUserService: Partial<UserService> = {
        createUser: jest.fn(),
        getAllUsers: jest.fn(),
        deleteUser: jest.fn()
    }

    beforeEach(() => {
        jest.clearAllMocks()
    })
    
    const userController = new UserController(mockUserService as UserService);

    it('Deve adicionar um novo usuário', () => {
        const mockRequest = {
            body: {
                name: 'Nath',
                email: 'nath@test.com'
            }
        } as Request
        const mockResponse = makeMockResponse()
        userController.createUser(mockRequest, mockResponse)
        expect(mockResponse.state.status).toBe(201)
        expect(mockResponse.state.json).toMatchObject({ message: 'Usuário criado' })
        expect(mockUserService.createUser).toHaveBeenCalledWith('Nath', 'nath@test.com')
    })

    it('deve retornar um erro caso o usuário nao informe o name', () => {
        const mockRequest = {
            body: {
                email: 'nath@test.com'
            }
        } as Request
        const mockResponse = makeMockResponse()
        userController.createUser(mockRequest, mockResponse)
        expect(mockResponse.state.status).toBe(400)
        expect(mockResponse.state.json).toMatchObject({ message: 'Name is required' })
    })

    it('deve retornar todos os usuários', () => {
        const mockRequest = {} as Request
        const mockResponse = makeMockResponse()
        const users = [
            { name: 'Nath', email: 'nath@test.com' }
        ]
        ;(mockUserService.getAllUsers as jest.Mock).mockReturnValue(users)

        userController.getAllUsers(mockRequest, mockResponse)

        expect(mockUserService.getAllUsers).toHaveBeenCalled()
        expect(mockResponse.state.status).toBe(200)
        expect(mockResponse.state.json).toMatchObject({ users })
    })

    it('deve retornar um erro caso o usuário nao informe o email', () => {
        const mockRequest = {
            body: {
                name: 'Nath'
            }
        } as Request
        const mockResponse = makeMockResponse()
        userController.createUser(mockRequest, mockResponse)
        expect(mockResponse.state.status).toBe(400)
        expect(mockResponse.state.json).toMatchObject({ message: 'Email is required' })
    })

    it('deve deletar um usuário existente', () => {
        const mockRequest = {
            params: {
                email: 'nath@test.com'
            }
        } as unknown as Request
        const mockResponse = makeMockResponse()

        ;(mockUserService.deleteUser as jest.Mock).mockReturnValue(true)
        userController.deleteUser(mockRequest, mockResponse)

        expect(mockUserService.deleteUser).toHaveBeenCalledWith('nath@test.com')
        expect(mockResponse.state.status).toBe(200)
        expect(mockResponse.state.json).toMatchObject({ message: 'Usuário deletado' })
    })

    it('deve retornar 404 ao tentar deletar usuário inexistente', () => {
        const mockRequest = {
            params: {
                email: 'notfound@test.com'
            }
        } as unknown as Request
        const mockResponse = makeMockResponse()

        ;(mockUserService.deleteUser as jest.Mock).mockReturnValue(false)
        userController.deleteUser(mockRequest, mockResponse)

        expect(mockResponse.state.status).toBe(404)
        expect(mockResponse.state.json).toMatchObject({ message: 'User not found' })
    })
})
