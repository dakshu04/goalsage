import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

function isToday(date: Date) {
  const d = new Date(date);
  const today = new Date();
  return (
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  );
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isThisWeek(date: Date) {
  const today = new Date();
  const d = new Date(date);

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  const endOfWeek = new Date(today);
  endOfWeek.setDate(today.getDate() + (6 - today.getDay()));

  return d >= startOfWeek && d <= endOfWeek;
}

// Calculate streak
function computeStreak(entries: { date: Date; completed: boolean }[]) {
  if (!entries.length) return 0;

  let streak = 0;
  const today = new Date();
  const entriesByDay = new Map();

  entries.forEach((e) => {
    const key = e.date.toISOString().split("T")[0];
    entriesByDay.set(key, true);
  });

  for (let i = 0; i < 365; i++) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const key = d.toISOString().split("T")[0];

    if (entriesByDay.has(key)) streak++;
    else break;
  }

  return streak;
}

export async function GET() {
  const { userId } = await auth();

  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Fetch habits including entries
  const habits = await prisma.habit.findMany({
    where: { userId },
    include: { entries: true },
    orderBy: { createdAt: "desc" },
  });

  // Today’s habits with status
  const todayHabits = habits.map((habit) => {
    const completedToday = habit.entries.some(
      (e) => isToday(e.date) && e.completed
    );

    const streak = computeStreak(habit.entries);

    return {
      id: habit.id,
      name: habit.name,
      frequency: habit.frequency,
      completed: completedToday,
      streak: streak,
    };
  });

  // Daily progress
  const completedToday = todayHabits.filter((h) => h.completed).length;
  const totalHabits = todayHabits.length;
  const progressPercent =
    totalHabits === 0 ? 0 : Math.round((completedToday / totalHabits) * 100);

  // Weekly snapshot (last 7 days)
  const weeklySnapshot = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);

    const count = habits.reduce((acc, habit) => {
      const done = habit.entries.some(
        (e) => isSameDay(new Date(e.date), d) && e.completed
      );
      return acc + (done ? 1 : 0);
    }, 0);

    weeklySnapshot.push({
      day: d.toLocaleString("en-US", { weekday: "short" }),
      count,
    });
  }

  // Best streak habit
  const bestStreakHabit = todayHabits.reduce(
    (max, habit) => (habit.streak > max.streak ? habit : max),
    { id: 0, name: "None", streak: 0 }
  );

  return NextResponse.json({
    todayHabits,
    summary: {
      completedToday,
      totalHabits,
      progressPercent,
    },
    weeklySnapshot,
    bestStreakHabit,
  });
}
