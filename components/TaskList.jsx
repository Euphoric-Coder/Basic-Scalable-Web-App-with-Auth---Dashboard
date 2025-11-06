"use client";

export default function TaskList({ tasks, onUpdate, onDelete }) {
  if (!tasks.length) return <p className="text-gray-500">No tasks yet.</p>;
  return (
    <ul className="grid gap-3">
      {tasks.map((t) => (
        <li key={t.id} className="card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">{t.title}</h3>
              {t.description && (
                <p className="text-sm text-gray-600">{t.description}</p>
              )}
              <span className="text-xs px-2 py-1 rounded bg-gray-100">
                {t.status}
              </span>
            </div>
            <div className="flex gap-2">
              <select
                className="input"
                value={t.status}
                onChange={(e) => onUpdate(t.id, { status: e.target.value })}
              >
                <option value="todo">todo</option>
                <option value="in_progress">in_progress</option>
                <option value="done">done</option>
              </select>
              <button className="btn" onClick={() => onDelete(t.id)}>
                Delete
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
