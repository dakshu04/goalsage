import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: { id: number } }) {
  const habitId = (params.id);

  try {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const habit = await prisma.habit.findFirst({
        where: {
            id: habitId,
            userId,
        },
    });

    return NextResponse.json(habit);
    } catch (error) {
        return NextResponse.json({ message: "Failed to load" }, { status: 500 });
    }
}
