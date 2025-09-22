import { useState, useEffect } from 'react';

import { ITodo } from './global/types/todo.types';
import { FilterType } from './global/types/filter.types';
import { Filter, TodoForm, TodoList } from './components';

import { Container, GlobalStyle } from './styles';

export default function App() {
	const [todos, setTodos] = useState<Array<ITodo>>([]);
	const [filter, setFilter] = useState<FilterType>('all');

	const filteredTodos = todos.filter(todo => {
		if (filter === 'completed') return todo.completed;
		if (filter === 'incomplete') return !todo.completed;
		return true;
	});

	function addTodo(title: string, description: string): void {
		const newTodo = { id: Date.now(), title, description, completed: false };
		setTodos([
			...todos,
			{ id: Date.now(), title, description, completed: false },
		]);
		localStorage.setItem('todos', JSON.stringify([...todos, newTodo]));
	}

	function toggleComplete(id: number) {
		const completedTodo = todos.find(item => item.id === id)
		const titleTodo = completedTodo?.title
		const descriptionTodo = completedTodo?.description
		
		const filteredCompletedTodo = todos.filter(item => item.id !== id)
		const newTodo = { id, title: titleTodo, description: descriptionTodo, completed: true };

		setTodos(
			todos.map(todo =>
				todo.id === id ? { ...todo, completed: !todo.completed } : todo,
			),
		);

		localStorage.setItem('todos', JSON.stringify([...filteredCompletedTodo, newTodo]));
	}

	function removeTodo(id: number) {
		setTodos(todos.filter(todo => todo.id !== id));
		localStorage.setItem('todos', JSON.stringify(todos.filter(todo => todo.id !== id)));
	}

	function editTodo(id: number, newTitle: string, newDescription?: string) {
		const completedTodo = todos.find(item => item.id === id)
		const completedStateTodo = completedTodo?.completed
		const filteredCompletedTodo = todos.filter(item => item.id !== id)
		const newTodo = { id, title: newTitle, description: newDescription, completed: completedStateTodo };

		setTodos(
			todos.map(todo =>
				todo.id === id
					? { ...todo, title: newTitle, description: newDescription }
					: todo,
			),
		);

		localStorage.setItem('todos', JSON.stringify([...filteredCompletedTodo, newTodo]));
	}

	function sortByTitle() {
		const newTodos = [...todos].sort((a, b) => a.title.localeCompare(b.title))
		setTodos(newTodos);
		localStorage.setItem('todos', JSON.stringify(newTodos));
	}

	useEffect(() => {
		const storedTodos = localStorage.getItem('todos')
			? JSON.parse(localStorage.getItem('todos') || '')
			: [];
		setTodos(storedTodos);

		const storedFilter = localStorage.getItem('filter') || 'all';
		setFilter(storedFilter as FilterType);
	}, []);

	useEffect(() => {}, [])

	useEffect(() => {
		localStorage.setItem('filter', filter);
	}, [filter]);

	return (
		<Container>
			<GlobalStyle />
			<h1>Todo List</h1>
			<TodoForm addTodo={addTodo} todos={todos} />
			<Filter filter={filter} setFilter={setFilter} sortByTitle={sortByTitle} />
			<TodoList
				todos={filteredTodos}
				toggleComplete={toggleComplete}
				removeTodo={removeTodo}
				editTodo={editTodo}
			/>
		</Container>
	);
}
