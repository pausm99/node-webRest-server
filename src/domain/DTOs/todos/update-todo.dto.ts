export class UpdateTodoDTO {
	private constructor(public readonly id: number, public readonly title?: string, public readonly completedAt?: Date) {}

	get values() {
		const returnObj: { [key: string]: any } = {}

		if (this.title) returnObj.title = this.title
		if (this.completedAt) returnObj.completedAt = this.completedAt

		return returnObj
	}

	static create(props: { [key: string]: any }): [string?, UpdateTodoDTO?] {
		const { title, completedAt, id } = props
		let newCompletedAt = completedAt

		if (!id || isNaN(Number(id))) return ['Id must be a valid number', undefined]

		if (typeof title !== 'string') return ['Title must be a string', undefined]
		if (completedAt) {
			newCompletedAt = new Date(completedAt)
			if (newCompletedAt.toString() === 'Invalid Date') return ['CompletedAt must be a valid date']
		}

		return [undefined, new UpdateTodoDTO(id, title, newCompletedAt)]
	}
}
