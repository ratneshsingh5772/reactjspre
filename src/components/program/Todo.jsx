import React,{useState} from "react";

function Todo (){
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);
    

    const addTodo = () => {
        if (task.trim() != "") {
            setTodos([...todos,{id: Date.now(), text: task}]);
            setTask("");
        }
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    }

    return (
        <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Todo List
                </h2>
                <div className="flex mb-4">
                    <input
                        type="text"
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter a new task"
                    />
                    <button
                        onClick={addTodo}
                        className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-r-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        Add
                    </button>
                </div>
                <ul>
                    {todos.map((todo) => (
                        <li key={todo.id} className="flex justify-between items-center mb-2">
                            <span className="text-gray-900 dark:text-white">{todo.text}</span>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )



}

export default Todo;