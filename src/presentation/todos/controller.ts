import { Request, Response } from 'express'
import { prisma } from '../../data/postgres'
import { CreateTodoDTO, UpdateTodoDTO } from '../../domain/DTOs'

export class TodosController {
	/**
	 * Dependency injection
	 */
	constructor() {}

	public getTodos = async (req: Request, res: Response) => {
		const todos = await prisma.todo.findMany()

		return res.json(todos)
	}

	public getTododById = async (req: Request, res: Response) => {
		const id = req.params.id

		if (isNaN(Number(id))) {
			return res.status(400).json({
				error: `Invalid id: ${id} is not a number`,
			})
		}

		const todo = await prisma.todo.findFirst({
			where: {
				id: Number(id),
			},
		})

		if (!todo) {
			return res.status(404).json({
				error: `TODO with id ${id} not found`,
			})
		}

		return res.json(todo)
	}

	public createTodo = async (req: Request, res: Response) => {
		const [error, createTodoDTO] = CreateTodoDTO.create(req.body)

		if (error) {
			return res.status(400).json({
				error,
			})
		}

		const todo = await prisma.todo.create({
			data: createTodoDTO!,
		})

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

		const todo = await prisma.todo.findFirst({
			where: {
				id: Number(id),
			},
		})

		if (!todo) {
			return res.status(404).json({
				error: `TODO with id ${id} not found`,
			})
		}

		const updatedTodo = await prisma.todo.update({
			where: {
				id: Number(id),
			},
			data: updateTodoDTO!.values,
		})

		return res.status(200).json(updatedTodo)
	}

	public deleteTodo = async (req: Request, res: Response) => {
		const { id } = req.params

		if (isNaN(Number(id))) {
			return res.status(400).json({
				error: `Invalid id: ${id} is not a number`,
			})
		}

		const todo = await prisma.todo.findFirst({
			where: {
				id: Number(id),
			},
		})

		if (!todo) {
			return res.status(404).json({
				error: `TODO with id ${id} not found`,
			})
		}

		const deletedTodo = await prisma.todo.delete({
			where: {
				id: Number(id),
			},
		})

		deletedTodo ? res.json(deletedTodo) : res.status(400).json({ error: `TODO with id ${id} not found` })
	}
}
