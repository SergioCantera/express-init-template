// User controller
// Handles business logic and coordinates between routes and models

import { type Request, type Response } from 'express'
import { UserModel, type CreateUserDTO, type UpdateUserDTO } from '../models/User.js'

export const usersController = {
  // GET /api/users - Get all users
  getAllUsers: async (req: Request, res: Response): Promise<void> => {
    try {
      const users = await UserModel.findAll()
      res.json({
        success: true,
        data: users
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching users'
      })
    }
  },

  // GET /api/users/:id - Get user by ID
  getUserById: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params
      const user = await UserModel.findById(id)

      if (user == null) {
        res.status(404).json({
          success: false,
          message: 'User not found'
        })
        return
      }

      res.json({
        success: true,
        data: user
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching user'
      })
    }
  },

  // POST /api/users - Create new user
  createUser: async (req: Request, res: Response): Promise<void> => {
    try {
      const userData: CreateUserDTO = req.body

      // Basic validation
      if (userData.name == null || userData.email == null) {
        res.status(400).json({
          success: false,
          message: 'Name and email are required'
        })
        return
      }

      const newUser = await UserModel.create(userData)
      res.status(201).json({
        success: true,
        data: newUser
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating user'
      })
    }
  },

  // PUT /api/users/:id - Update user
  updateUser: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params
      const userData: UpdateUserDTO = req.body

      const updatedUser = await UserModel.update(id, userData)

      if (updatedUser == null) {
        res.status(404).json({
          success: false,
          message: 'User not found'
        })
        return
      }

      res.json({
        success: true,
        data: updatedUser
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error updating user'
      })
    }
  },

  // DELETE /api/users/:id - Delete user
  deleteUser: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params
      const deleted = await UserModel.delete(id)

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'User not found'
        })
        return
      }

      res.json({
        success: true,
        message: 'User deleted successfully'
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error deleting user'
      })
    }
  }
}
