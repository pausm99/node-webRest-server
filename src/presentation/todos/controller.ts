import { Request, Response } from 'express'
import { CreateTodo, DeleteTodo, GetTodo, GetTodos, TodoRepository, UpdateTodo } from '../../domain'
import { CreateTodoDTO, UpdateTodoDTO } from '../../domain/DTOs'

export class TodosController {
	/**
	 * Dependency injection
	 */
	constructor(private readonly todoRepository: TodoRepository) {}

	public getTodos = (req: Request, res: Response) => {
		new GetTodos(this.todoRepository)
			.execute()
			.then(todos => res.json(todos))
			.catch(error => res.status(400).json({ error }))
	}

	public getTododById = (req: Request, res: Response) => {
		const id = req.params.id

		new GetTodo(this.todoRepository)
			.execute(Number(id))
			.then(todo => res.json(todo))
			.catch(error => res.status(400).json({ error }))
	}

	public createTodo = (req: Request, res: Response) => {
		const [error, createTodoDTO] = CreateTodoDTO.create(req.body)

		if (error) {
			return res.status(400).json({
				error,
			})
		}

		new CreateTodo(this.todoRepository)
			.execute(createTodoDTO!)
			.then(todo => res.status(201).json(todo))
			.catch(error => res.status(400).json({ error }))
	}

	public updateTodo = (req: Request, res: Response) => {
		const id = +req.params.id
		const [error, updateTodoDTO] = UpdateTodoDTO.create({ ...req.body, id })

		if (error) {
			return res.status(400).json({
				error,
			})
		}

		new UpdateTodo(this.todoRepository)
			.execute(updateTodoDTO!)
			.then(todo => res.status(200).json(todo))
			.catch(error => res.status(400).json({ error }))
	}

	public deleteTodo = (req: Request, res: Response) => {
		const { id } = req.params

		new DeleteTodo(this.todoRepository)
			.execute(Number(id))
			.then(todo => res.status(200).json(todo))
			.catch(error => res.status(400).json({ error }))
	}
}
