// User routes
// Defines the API endpoints for user operations

import { Router } from 'express'
import { usersController } from '../controllers/users.controller.js'

const router = Router()

// GET /api/users - Get all users
router.get('/', usersController.getAllUsers)

// GET /api/users/:id - Get user by ID
router.get('/:id', usersController.getUserById)

// POST /api/users - Create new user
router.post('/', usersController.createUser)

// PUT /api/users/:id - Update user
router.put('/:id', usersController.updateUser)

// DELETE /api/users/:id - Delete user
router.delete('/:id', usersController.deleteUser)

export default router
