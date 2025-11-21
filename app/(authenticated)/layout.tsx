

"use client";

import Sidebar from "./components/sidebar";


export default function Layout({ children }: {
    children: React.ReactNode
}) {
  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />
      <main className="ml-64 p-6 flex-1 p-10">
        {children}   {/* <- Required */}
      </main>
    </div>
  );
}
