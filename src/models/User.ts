// User model example
// In a real application, this would integrate with a database (e.g., Prisma, TypeORM, Mongoose)

export interface User {
  id: string
  name: string
  email: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateUserDTO {
  name: string
  email: string
}

export interface UpdateUserDTO {
  name?: string
  email?: string
}

// Mock database - replace with real database in production
let users: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02')
  }
]

export const UserModel = {
  // Get all users
  findAll: async (): Promise<User[]> => {
    return users
  },

  // Get user by ID
  findById: async (id: string): Promise<User | undefined> => {
    return users.find(user => user.id === id)
  },

  // Create new user
  create: async (data: CreateUserDTO): Promise<User> => {
    const newUser: User = {
      id: String(users.length + 1),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    users.push(newUser)
    return newUser
  },

  // Update user
  update: async (id: string, data: UpdateUserDTO): Promise<User | undefined> => {
    const index = users.findIndex(user => user.id === id)
    if (index === -1) return undefined

    users[index] = {
      ...users[index],
      ...data,
      updatedAt: new Date()
    }
    return users[index]
  },

  // Delete user
  delete: async (id: string): Promise<boolean> => {
    const index = users.findIndex(user => user.id === id)
    if (index === -1) return false

    users = users.filter(user => user.id !== id)
    return true
  }
}
