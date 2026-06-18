function TaskCard({ task, onToggleStatus, onDelete }) {
    return (
        <div className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition">
            <h2
                className={`text-xl font-semibold ${task.status === "completed"
                        ? "line-through text-gray-400"
                        : ""
                    }`}
            >
                {task.title}
            </h2>

            <p className="text-gray-600 mt-2">
                {task.description || "No description"}
            </p>

            <div className="mt-4">
                <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${task.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                >
                    {task.status}
                </span>
            </div>

            <div className="flex gap-3 mt-5">
                <button
                    onClick={() => onToggleStatus(task)}
                    className={`px-4 py-2 rounded-lg text-white ${task.status === "completed"
                            ? "bg-yellow-500 hover:bg-yellow-600"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                >
                    {task.status === "completed"
                        ? "Mark Pending"
                        : "Complete"}
                </button>

                <button
                    onClick={() => onDelete(task._id)}
                    className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;