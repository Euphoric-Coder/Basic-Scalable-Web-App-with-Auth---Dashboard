"use client";
import { useState } from "react";

export default function TaskForm({ onCreate }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
  });

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await onCreate(form);
        setForm({ title: "", description: "", status: "todo" });
      }}
      className="grid gap-2"
    >
      <input
        className="input"
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        className="input"
        placeholder="Description (optional)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <select
        className="input"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="todo">To do</option>
        <option value="in_progress">In progress</option>
        <option value="done">Done</option>
      </select>
      <button className="btn" type="submit">
        Add Task
      </button>
    </form>
  );
}
