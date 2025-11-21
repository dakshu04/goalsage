"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Flame } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// ------------ Types ------------
type TodayHabit = {
  id: number;
  name: string;
  completed: boolean;
  streak: number;
};

type Summary = {
  completedToday: number;
  totalHabits: number;
  progressPercent: number;
};

type Weekly = {
  day: string;
  count: number;
};

type BestStreakHabit = {
  id: number;
  name: string;
  streak: number;
};

// ------------ Component ------------
export default function DashboardPage() {
  const [todayHabits, setTodayHabits] = useState<TodayHabit[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [weekly, setWeekly] = useState<Weekly[]>([]);
  const [bestStreak, setBestStreak] = useState<BestStreakHabit | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await axios.get("/api/dashboard");

        setTodayHabits(res.data.todayHabits);
        setSummary(res.data.summary);
        setWeekly(res.data.weeklySnapshot);
        setBestStreak(res.data.bestStreakHabit);
      } catch (err) {
        console.error("Error loading dashboard:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  // ------------ Smooth Toggle ------------
  const toggleHabit = async (habitId: number, currentCompleted: boolean) => {
    // 1️⃣ Optimistic UI update
    setTodayHabits((prev) =>
      prev
        .map((h) =>
          h.id === habitId ? { ...h, completed: !currentCompleted } : h
        )
        .sort((a, b) => Number(a.completed) - Number(b.completed))
    );

    try {
      // 2️⃣ Update backend
      await axios.post("/api/habits/toggle", {
        habitId,
        completed: !currentCompleted,
      });
      

      // 3️⃣ Sync updated data (summary, weekly, streaks)
      const res = await axios.get("/api/dashboard");

      setSummary(res.data.summary);
      setWeekly(res.data.weeklySnapshot);
      setBestStreak(res.data.bestStreakHabit);

    } catch (err) {
      console.error("Toggle error:", err);

      // ❌ Revert change if API fails
      setTodayHabits((prev) =>
        prev
          .map((h) =>
            h.id === habitId ? { ...h, completed: currentCompleted } : h
          )
          .sort((a, b) => Number(a.completed) - Number(b.completed))
      );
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


  return (
    <div className="space-y-10">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Today</h1>
        <p className="text-gray-500 mt-1">Track and complete your habits.</p>
      </div>

      {/* PROGRESS */}
      <div>
        <p className="text-sm text-gray-400 mb-1">
          {summary?.completedToday} / {summary?.totalHabits} habits done
        </p>

        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 transition-all duration-500"
            style={{ width: `${summary?.progressPercent}%` }}
          />
        </div>
      </div>

      {/* TODAY HABITS */}
      <div className="space-y-3">
        {todayHabits.map((habit) => (
          <div
            key={habit.id}
            className="flex items-center justify-between p-3 rounded-lg bg-gray-900 hover:bg-gray-850 transition-all duration-300"
          >
            <div>
              <p
                className={`text-base transition-all duration-300 ${
                  habit.completed ? "line-through text-gray-600" : "text-white"
                }`}
              >
                {habit.name}
              </p>

              <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                <Flame className="text-orange-500" size={14} />
                <span>{habit.streak} days</span>
              </div>
            </div>

            {/* Animated Toggle */}
            {habit.completed ? (
              <CheckCircle2
                className="text-green-500 cursor-pointer hover:scale-110 transition-all"
                size={26}
                onClick={() => toggleHabit(habit.id, habit.completed)}
              />
            ) : (
              <Circle
                className="text-gray-600 cursor-pointer hover:scale-110 transition-all"
                size={26}
                onClick={() => toggleHabit(habit.id, habit.completed)}
              />
            )}
          </div>
        ))}
      </div>

      {/* AI HINT */}
      <div className="p-4 bg-gray-900 rounded-lg">
        <h2 className="text-lg font-medium mb-1">AI Insight</h2>
        <p className="text-gray-500 text-sm">
          Your strongest streak is{" "}
          <span className="text-green-400 font-medium">
            {bestStreak?.streak} days
          </span>{" "}
          on “{bestStreak?.name}”.
        </p>
      </div>

      {/* WEEKLY SNAPSHOT */}
      <div className="p-4 bg-gray-900 rounded-lg space-y-3">
        <h2 className="text-lg font-medium">Weekly Progress</h2>

        <div className="flex justify-between">
          {weekly.map((day) => (
            <div key={day.day} className="text-center">
              <p className="text-gray-500 text-xs">{day.day}</p>
              <p className="text-lg font-semibold text-green-400">{day.count}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
