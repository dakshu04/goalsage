"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

interface Habit {
  id: number;
  name: string;
}

export default function HabitEditClient({ habitId }: { habitId: string }) {
  const router = useRouter();

  const [habit, setHabit] = useState<Habit | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHabit() {
      try {
        const res = await axios.get(`/api/habits/${habitId}`);
        setHabit(res.data);
        setName(res.data.name);
      } catch (err) {
        setError("Failed to load habit");
      } finally {
        setLoading(false);
      }
    }
    fetchHabit();
  }, [habitId]);

  async function handleUpdate() {
    try {
      await axios.patch(`/api/habits/${habitId}`, { name });
      router.push("/habits");
    } catch (err) {
      setError("Failed to update habit");
    }
  }

  async function handleDelete() {
    try {
      await axios.delete(`/api/habits/${habitId}`);
      router.push("/habits");
    } catch (err) {
      setError("Failed to delete habit");
    }
  }

  if (loading)
    return (
      <div className="flex items-center justify-center h-40">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"></div>
      </div>
    );

  return (
    <div>
      <h1>Edit Habit</h1>

      {error && <p className="text-red-400 mb-4">{error}</p>}

      <label>Habit Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} />

      <button onClick={handleUpdate}>Save Changes</button>

      <button onClick={handleDelete} className="bg-red-600 px-4 py-2 rounded-md">
        Delete Habit
      </button>
    </div>
  );
}
