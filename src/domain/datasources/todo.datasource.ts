import { CreateTodoDTO, UpdateTodoDTO } from '../DTOs';
import { TodoEntity } from '../entities/todo.entity'

export abstract class TodoDataSource {
	abstract create(createTodoDTO: CreateTodoDTO): Promise<TodoEntity>
    abstract getAll(): Promise<TodoEntity[]>
    abstract findById(id: number): Promise<TodoEntity>
    abstract updateById(updateTodoDTO: UpdateTodoDTO): Promise<TodoEntity>
    abstract deleteById(id: number): Promise<TodoEntity>
}
