import { Request, Response } from 'express'

const todos = [
	{
		id: 1,
		title: 'Buy milk',
		completedAt: new Date(),
	},
	{
		id: 2,
		title: 'Buy bread',
		completedAt: new Date(),
	},
	{
		id: 3,
		title: 'Buy eggs',
		completedAt: null,
	},
]

export class TodosController {
	/**
	 * Dependency injection
	 */
	constructor() {}

	public getTodos = (req: Request, res: Response) => {
		return res.json(todos)
	}

	public getTododById = (req: Request, res: Response) => {
		const id = req.params.id

		if (isNaN(Number(id))) {
			return res.status(400).json({
				error: `Invalid id: ${id} is not a number`,
			})
		}

		const todo = todos.find(todo => todo.id === Number(id))

		if (!todo) {
			return res.status(404).json({
				error: `TODO with id ${id} not found`,
			})
		}

		return res.json(todo)
	}

	public createTodo = (req: Request, res: Response) => {
		const { title } = req.body

		if (!title) {
			return res.status(400).json({
				error: 'Title is required',
			})
		}

		const newTodo = {
			id: todos.length + 1,
			title,
			completedAt: null,
		}

		todos.push(newTodo)

		return res.status(201).json(newTodo)
	}

	public updateTodo = (req: Request, res: Response) => {
		const { id } = req.params
		const { title, completedAt } = req.body

		if (isNaN(Number(id))) {
			return res.status(400).json({
				error: `Invalid id: ${id} is not a number`,
			})
		}

		const todo = todos.find(todo => todo.id === Number(id))

		if (!todo) {
			return res.status(404).json({
				error: `TODO with id ${id} not found`,
			})
		}

		todo.title = title || todo.title
		todo.completedAt = completedAt === 'null' ? null : new Date(completedAt || todo.completedAt)

		return res.json(todo)
	}

	public deleteTodo = (req: Request, res: Response) => {
		const { id } = req.params

		if (isNaN(Number(id))) {
			return res.status(400).json({
				error: `Invalid id: ${id} is not a number`,
			})
		}

		const todoIndex = todos.findIndex(todo => todo.id === Number(id))

		if (todoIndex === -1) {
			return res.status(404).json({
				error: `TODO with id ${id} not found`,
			})
		}

		todos.splice(todoIndex, 1)

		return res.status(204).json()
	}
}
