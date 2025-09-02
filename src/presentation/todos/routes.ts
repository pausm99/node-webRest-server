import { Router } from 'express'
import { TodosController } from './controller'
import { TodoDataSourceImplementation } from '../../infrastructure/datasource/todo.datasource.implementation'
import { TodoRepositoryImplementation } from '../../infrastructure/repositories/todo.repository.implementation'

export class TodoRoutes {
	static get routes(): Router {
		const router = Router()

		const dataSource = new TodoDataSourceImplementation()
		const todoRepository = new TodoRepositoryImplementation(dataSource)

		const todoController = new TodosController(todoRepository)

		router.get('/', todoController.getTodos)
		router.get('/:id', todoController.getTododById)
		router.post('/', todoController.createTodo)
		router.put('/:id', todoController.updateTodo)
		router.delete('/:id', todoController.deleteTodo)

		return router
	}
}
