import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();

  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const habits = await prisma.habit.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(habits);
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();

  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, frequency } = body;

  if (!name || !frequency) {
    return NextResponse.json(
      { error: "Missing fields" },
      { status: 400 }
    );
  }

  const habit = await prisma.habit.create({
    data: {
      userId,
      name,
      frequency,
    },
  });

  return NextResponse.json(habit);
}
