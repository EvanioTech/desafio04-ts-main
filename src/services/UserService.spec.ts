import { User, UserService } from "./UserService";

describe('UserService', () => {
    const mockDb: User[] = []
    const userService = new UserService(mockDb);

    beforeEach(() => {
        mockDb.length = 0
        jest.clearAllMocks()
    })

    it('Deve adicionar um novo usuário', () => {
        const mockConsole = jest.spyOn(global.console, 'log')
        userService.createUser('nath', 'nath@test.com');
        expect(mockConsole).toHaveBeenCalledWith('DB atualizado', mockDb)
    })

    it('deve deletar um usuário existente', () => {
        mockDb.push({ name: 'Nath', email: 'nath@test.com' })

        const deletedUser = userService.deleteUser('nath@test.com')

        expect(deletedUser).toBe(true)
        expect(mockDb).toHaveLength(0)
    })

    it('deve retornar false ao tentar deletar usuário inexistente', () => {
        const deletedUser = userService.deleteUser('notfound@test.com')

        expect(deletedUser).toBe(false)
        expect(mockDb).toHaveLength(0)
    })
})
