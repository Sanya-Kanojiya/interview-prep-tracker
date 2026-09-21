import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    onAddTask({
      title,
      description,
    });

    setTitle("");
    setDescription("");
  };

  return (
    <div className="card mb-6 p-6">
      <h2 className="mb-1 text-lg font-semibold text-navy">
        Add New Task
      </h2>
      <p className="mb-5 text-sm text-muted">
        Keep the next step small and specific.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="field"
          />
        </div>

        <div className="mb-4">
          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            className="field-box"
          />
        </div>

        <button
          type="submit"
          className="btn-primary"
        >
          Create Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
