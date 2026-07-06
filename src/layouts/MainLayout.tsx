import { Outlet } from "react-router-dom";

export function MainLayout() {
return (
  <div className="flex min-h-screen bg-slate-950 text-white">
    <aside className="w-64 border-r border-slate-800 bg-slate-900 p-6">
      <h1 className="text-xl font-bold">
        🍎 Apple Price Intelligence
      </h1>
    </aside>

    <main className="flex-1 p-8">
      <Outlet />
    </main>
  </div>
);
}