function TaskCard({ task, onToggleStatus, onDelete }) {
    return (
        <div className="card card-hover p-6">
            <h2
                className={`text-xl font-semibold tracking-tight ${task.status === "completed"
                        ? "text-[#9a9489] line-through"
                        : "text-navy"
                    }`}
            >
                {task.title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
                {task.description || "No description"}
            </p>

            <div className="mt-4">
                <span
                    className={`badge ${task.status === "completed"
                            ? "bg-[#e8f5ee] text-[#1f7a4d]"
                            : "bg-[#f8edd2] text-[#8a6418]"
                        }`}
                >
                    {task.status}
                </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                <button
                    onClick={() => onToggleStatus(task)}
                    className={
                        task.status === "completed"
                            ? "btn-warn"
                            : "btn-success"
                    }
                >
                    {task.status === "completed"
                        ? "Mark Pending"
                        : "Complete"}
                </button>

                <button
                    onClick={() => onDelete(task._id)}
                    className="btn-danger"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;
