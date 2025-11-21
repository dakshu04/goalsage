import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) return new Response("Unauthorized", { status: 401 });

    const { habitId, completed } = await req.json();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (completed) {
      // Mark habit as completed → insert today's entry
      await prisma.habitEntry.create({
        data: {
          habitId,
          date: today,
          completed: true,
        },
      });
    } else {
      // Unmark → delete any entry for today
      await prisma.habitEntry.deleteMany({
        where: {
          habitId,
          date: today,
        },
      });
    }

    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("Toggle API Error:", err);
    return new Response("Server Error", { status: 500 });
  }
}
