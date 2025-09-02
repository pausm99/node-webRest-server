import { Request, Response } from 'express'
import { TodoRepository } from '../../domain'
import { CreateTodoDTO, UpdateTodoDTO } from '../../domain/DTOs'

export class TodosController {
	/**
	 * Dependency injection
	 */
	constructor(private readonly todoRepository: TodoRepository) {}

	public getTodos = async (req: Request, res: Response) => {
		const todos = await this.todoRepository.getAll()
		return res.json(todos)
	}

	public getTododById = async (req: Request, res: Response) => {
		const id = req.params.id

		try {
			const todo = await this.todoRepository.findById(Number(id))
			return res.json(todo)
		} catch (error) {
			return res.status(400).json({
				error,
			})
		}
	}

	public createTodo = async (req: Request, res: Response) => {
		const [error, createTodoDTO] = CreateTodoDTO.create(req.body)

		if (error) {
			return res.status(400).json({
				error,
			})
		}

		const todo = await this.todoRepository.create(createTodoDTO!)

		return res.status(201).json(todo)
	}

	public updateTodo = async (req: Request, res: Response) => {
		const id = +req.params.id
		const [error, updateTodoDTO] = UpdateTodoDTO.create({ ...req.body, id })

		if (error) {
			return res.status(400).json({
				error,
			})
		}

		const updatedTodo = await this.todoRepository.updateById(updateTodoDTO!)
		return res.status(200).json(updatedTodo)
	}

	public deleteTodo = async (req: Request, res: Response) => {
		const { id } = req.params

		const deletedTodo = await this.todoRepository.deleteById(Number(id))
		return res.status(200).json(deletedTodo)
	}
}
