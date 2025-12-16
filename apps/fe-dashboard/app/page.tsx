"use client";

import { useDashboardController } from "./hooks/useDashboardController";

export default function Dashboard() {
  const { prices } = useDashboardController();

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>
        <nav>
          <ul className="space-y-2">
            <li className="py-2 px-4 bg-slate-800 rounded font-medium">Overview</li>
            <li className="py-2 px-4 hover:bg-slate-800 rounded cursor-pointer transition-colors">Analytics</li>
            <li className="py-2 px-4 hover:bg-slate-800 rounded cursor-pointer transition-colors">Settings</li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Overview</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition">Action</button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
             <h3 className="text-sm font-medium text-slate-500 uppercase">Live Gold Price (Global)</h3>
             <div className="mt-2">
                {prices.length > 0 ? (
                  <p className="text-3xl font-bold text-slate-900">${prices[0]?.pricePerGram}<span className="text-sm font-normal text-slate-500">/g ({prices[0]?.karat})</span></p>
                ) : (
                  <p>Loading...</p>
                )}
             </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="text-sm font-medium text-slate-500 uppercase">Total Users</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">1,234</p>
            <span className="text-green-500 text-sm mt-2 block">↑ 12% from last month</span>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="text-sm font-medium text-slate-500 uppercase">Revenue</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">$45,234</p>
            <span className="text-green-500 text-sm mt-2 block">↑ 8% from last month</span>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="text-sm font-medium text-slate-500 uppercase">Active Sessions</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">567</p>
            <span className="text-red-500 text-sm mt-2 block">↓ 3% from last week</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Recent Activity</h3>
          <ul className="divide-y divide-slate-100">
            <li className="py-3 flex justify-between">
              <span>User <span className="font-semibold">John Doe</span> signed up</span>
              <span className="text-slate-500 text-sm">2 min ago</span>
            </li>
            <li className="py-3 flex justify-between">
              <span>New order #1234 from <span className="font-semibold">Acme Inc</span></span>
              <span className="text-slate-500 text-sm">15 min ago</span>
            </li>
            <li className="py-3 flex justify-between">
              <span>Server maintenance completed</span>
              <span className="text-slate-500 text-sm">1 hour ago</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
