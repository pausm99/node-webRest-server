export class CreateTodoDTO {
	private constructor(public readonly title: string) {}

    static create(props: {[key: string]: any}): [string?, CreateTodoDTO?] {
        const { title } = props

        if (!title || title.trim().length === 0) return ['Title is required', undefined]
        if (typeof title !== 'string') return ['Title must be a string', undefined]

        return [undefined, new CreateTodoDTO(title)]
    }
}
