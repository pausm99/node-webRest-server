import request from 'supertest'
import { prisma } from '../../../src/data/postgres'
import { testServer } from '../../test-server'

describe('TodoRoutes testing', () => {
	beforeAll(async () => {
		await testServer.start()
	})

	beforeEach(async () => {
		await prisma.todo.deleteMany()
	})

	afterAll(async () => {
		await testServer.close()
	})

	const todo1 = {
		title: 'Todo 1',
	}
	const todo2 = {
		title: 'Todo 2',
	}

	test('should return TODOs', async () => {
		await prisma.todo.createMany({
			data: [todo1, todo2],
		})
		const { body } = await request(testServer.app).get('/api/todos').expect(200)

		expect(body).toBeInstanceOf(Array)
		expect(body.length).toBe(2)
		expect(body[0].title).toBe(todo1.title)
		expect(body[1].title).toBe(todo2.title)
		expect(body[0].completedAt).toBeNull()
	})

	test('should return a TODO', async () => {
		const todo = await prisma.todo.create({
			data: todo1,
		})
		const { body } = await request(testServer.app).get(`/api/todos/${todo.id}`).expect(200)

		expect(body).toEqual({
			id: todo.id,
			title: todo.title,
			completedAt: todo.completedAt,
		})
	})

	test('should return a 404 NotFound', async () => {
		const todoId = 123
		const { body } = await request(testServer.app).get(`/api/todos/${todoId}`).expect(404)
		expect(body).toEqual({
			error: `Todo with id ${todoId} not found`,
		})
	})

	test('should return a new TODO', async () => {
		const { body } = await request(testServer.app).post('/api/todos').send(todo1).expect(201)

		expect(body).toEqual({
			id: expect.any(Number),
			title: todo1.title,
			completedAt: null,
		})
	})

	test('should return an error if title is not valid', async () => {
		const { body } = await request(testServer.app).post('/api/todos').send({ title: '' }).expect(400)
		expect(body).toEqual({
			error: expect.any(String),
		})
	})

	test('should return a updated TODO', async () => {
		const todo = await prisma.todo.create({
			data: todo1,
		})
		const { body } = await request(testServer.app).put(`/api/todos/${todo.id}`).send({ title: 'Todo 1 updated', completedAt: '2025-01-01' }).expect(200)

		expect(body).toEqual({
			id: todo.id,
			title: 'Todo 1 updated',
			completedAt: '2025-01-01T00:00:00.000Z',
		})
	})

	test('should return 404 if todo not found', async () => {
		const { body } = await request(testServer.app).put(`/api/todos/123`).send({ title: 'Todo 1 updated', completedAt: '2025-01-01' }).expect(404)
		expect(body).toEqual({
			error: `Todo with id 123 not found`,
		})
	})

	test('should return an updated TODO only the date', async () => {
		const todo = await prisma.todo.create({
			data: todo1,
		})
		const { body } = await request(testServer.app).put(`/api/todos/${todo.id}`).send({ completedAt: '2025-01-01', title: 'Todo 1 updated' }).expect(200)
		expect(body).toEqual({
			id: todo.id,
			title: 'Todo 1 updated',
			completedAt: '2025-01-01T00:00:00.000Z',
		})
	})

	test('should delete a TODO', async () => {
		const todo = await prisma.todo.create({
			data: todo1,
		})
		const { body } = await request(testServer.app).delete(`/api/todos/${todo.id}`).expect(200)
		expect(body).toEqual({
			id: todo.id,
			title: todo.title,
			completedAt: todo.completedAt,
		})
	})

	test('should return 404 if todo not found', async () => {
		const { body } = await request(testServer.app).delete(`/api/todos/123`).expect(404)
		expect(body).toEqual({
			error: `Todo with id 123 not found`,
		})
	})
})
