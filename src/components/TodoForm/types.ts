import { ITodo } from "../../global/types/todo.types";

export interface ITodoFormProps {
	todos: Array<ITodo>;
	addTodo: (title: string, description: string) => void;
}
