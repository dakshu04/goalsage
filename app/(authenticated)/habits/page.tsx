"use client";

import axios from "axios";
import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link"

export type HabitEntry = {
  id: number;
  habitId: number;
  date: string;
  completedAt: boolean;
};

export type Habit = {
  id: number;
  userId: string;
  name: string;
  frequency: "DAILY" | "WEEKLY";
  createdAt: string;
  entries: HabitEntry[];
};

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<"DAILY" | "WEEKLY">("DAILY");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const response = await axios.get("/api/habits");
        setHabits(response.data);
      } catch (error) {
        console.log(error);
        setError("Failed to load habits");
      } finally {
        setLoading(false);
      }
    };

    fetchHabits();
  }, []);

  const handleAddHabit = async () => {
    try {
      const resp = await axios.post("/api/habits", {
        name,
        frequency,
      });

      setHabits((prev) => [resp.data, ...prev]);
      setOpen(false);
      setName("");
      setFrequency("DAILY");
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-12">
    <div className="text-center">
      <div className="relative h-8 w-8 mx-auto mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20"></div>
          <div className="h-full w-full animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"></div>
        </div>
        <p className="text-emerald-400">Loading...</p>
      </div>
    </div>
  )

  if(error) return error

  return (
    <div className="space-y-8 relative">

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black min-h-screen bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-700 w-96 space-y-4">

            <h2 className="text-xl font-semibold">Add New Habit</h2>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Habit name"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white"
            />

            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as "DAILY" | "WEEKLY")}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white"
            >
              <option value="DAILY">Daily</option>
              <option value="WEEKLY">Weekly</option>
            </select>

            <div className="flex justify-between">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-700 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleAddHabit}
                className="px-4 py-2 bg-green-500 text-black rounded"
              >
                Add Habit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-1">Habits</h1>
        <p className="text-gray-400">Manage your habits here.</p>
      </div>

      {/* Add Habit Button */}
      <button
        className="cursor-pointer bg-green-500 text-black px-4 py-2 rounded font-medium"
        onClick={() => setOpen(true)}
      >
        + Add New Habit
      </button>

      {/* Habits List */}
      <div className="space-y-4">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className="flex justify-between items-center bg-gray-900 p-4 rounded border border-gray-800"
          >
            <div>
              <h2 className="text-lg font-medium">{habit.name}</h2>
              <p className="text-gray-400 text-sm">
                Frequency: {habit.frequency}
              </p>
            </div>

            <div className="flex gap-3">
              <Link href={`/habits/${habit.id}`}>
                <Pencil size={20} className="text-gray-400 cursor-pointer" />
              </Link>
              <Trash2 size={20} className="text-red-500 cursor-pointer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
