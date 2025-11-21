// app/habits/[id]/page.tsx

import HabitEditClient from "../components/HabitEditClient";


export default function Page({ params }: { params: { id: string } }) {
  return <HabitEditClient habitId={params.id} />;
}
