"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");

  const token =
    typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

  useEffect(() => {
    if (!token) router.replace("/login");
    (async () => {
      try {
        const p = await api.get("/profile");
        setProfile(p.data);
        await fetchTasks();
      } catch {
        localStorage.removeItem("access_token");
        router.replace("/login");
      }
    })();
  }, []);

  const fetchTasks = async () => {
    const { data } = await api.get("/tasks", { params: { q, status } });
    setTasks(data.items);
  };

  const onCreate = async (payload) => {
    await api.post("/tasks", payload);
    await fetchTasks();
  };

  const onUpdate = async (id, data) => {
    await api.put(`/tasks/${id}`, data);
    await fetchTasks();
  };

  const onDelete = async (id) => {
    await api.delete(`/tasks/${id}`);
    await fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    router.replace("/login");
  };

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <button className="btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold">Profile</h2>
        {profile ? (
          <div className="mt-2 text-sm">
            <p>
              <b>Name:</b> {profile.name}
            </p>
            <p>
              <b>Email:</b> {profile.email}
            </p>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>

      <div className="card grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold mb-3">Create Task</h2>
          <TaskForm onCreate={onCreate} />
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-3">Search & Filter</h2>
          <div className="flex gap-2">
            <input
              className="input"
              placeholder="Search..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <select
              className="input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">all</option>
              <option value="todo">todo</option>
              <option value="in_progress">in_progress</option>
              <option value="done">done</option>
            </select>
            <button className="btn" onClick={fetchTasks}>
              Apply
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-3">Your Tasks</h2>
        <TaskList tasks={tasks} onUpdate={onUpdate} onDelete={onDelete} />
      </div>
    </div>
  );
}
