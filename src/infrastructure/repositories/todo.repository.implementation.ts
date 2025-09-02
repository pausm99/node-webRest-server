import { CreateTodoDTO, TodoDataSource, TodoEntity, UpdateTodoDTO } from "../../domain"
import { TodoRepository } from "../../domain/repositories/todo.repository"

export class TodoRepositoryImplementation implements TodoRepository {

    constructor(private readonly dataSource: TodoDataSource) {}


    create(createTodoDTO: CreateTodoDTO): Promise<TodoEntity> {
        return this.dataSource.create(createTodoDTO)
    }
    getAll(): Promise<TodoEntity[]> {
        return this.dataSource.getAll()
    }
    findById(id: number): Promise<TodoEntity> {
        return this.dataSource.findById(id)
    }
    updateById(updateTodoDTO: UpdateTodoDTO): Promise<TodoEntity> {
        return this.dataSource.updateById(updateTodoDTO)
    }
    deleteById(id: number): Promise<TodoEntity> {
        return this.dataSource.deleteById(id)
    }



}
