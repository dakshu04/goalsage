"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Zap,
  Flame,
  BarChart2,
  Play,
  Check,
  User,
  Star,
} from "lucide-react";

export default function LandingPage() {
  const [showDemoModal, setShowDemoModal] = useState(false);


  return (
    <div className="min-h-screen bg-black text-gray-100 antialiased">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* NAV */}
        <nav className="flex items-center justify-between py-8">
          <div className="flex items-center gap-3">
            <div className="rounded-lg px-3 py-2 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/6 flex items-center gap-2">
              <span className="text-green-400 text-xl">GoalSage</span>
              <span className="text-sm text-gray-400">🌱</span>
            </div>
            <div className="hidden md:flex items-center gap-6 ml-6 text-sm text-gray-300">
              <a href="#features" className="hover:text-white">Features</a>
              <a href="#pricing" className="hover:text-white">Pricing</a>
              <a href="#testimonials" className="hover:text-white">Testimonials</a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="text-sm text-gray-300 hover:text-white hidden sm:inline"
            >
              Login
            </Link>

            <button
              onClick={() => setShowDemoModal(true)}
              className="inline-flex items-center gap-2 bg-transparent border border-green-500 text-green-400 hover:bg-green-500 hover:text-black transition px-4 py-2 rounded-md text-sm font-medium"
            >
              <Play size={16} />
              Watch Demo
            </button>

            <Link
              href="/sign-up"
              className="ml-2 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-black transition px-4 py-2 rounded-md text-sm font-semibold"
            >
              Get Started
            </Link>
          </div>
        </nav>

        {/* HERO */}
        <header className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-12">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Build better habits.
              <br />
              Every. Single. Day.
            </h1>

            <p className="text-lg text-gray-300 max-w-lg">
              GoalSage helps you stay consistent with smart habit tracking,
              streaks that motivate, and simple AI nudges that keep you on
              track. Lightweight. Fast. Designed to form lifelong routines.
            </p>

            <div className="flex flex-wrap gap-3 items-center">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-black px-5 py-3 rounded-2xl font-semibold shadow-sm"
              >
                Start Free
              </Link>

              <button
                onClick={() => setShowDemoModal(true)}
                className="inline-flex items-center gap-2 border border-white/10 text-sm text-gray-300 px-4 py-3 rounded-2xl hover:bg-white/3 transition"
              >
                <Play size={16} /> Watch Demo
              </button>

              <span className="ml-2 text-sm text-gray-400">No credit card • Cancel anytime</span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 max-w-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/5">
                  <Flame className="text-orange-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Streaks</div>
                  <div className="text-xs text-gray-400">Keep the fire burning</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/5">
                  <Zap className="text-yellow-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold">AI Coach</div>
                  <div className="text-xs text-gray-400">Tiny nudges that help</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/5">
                  <BarChart2 className="text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Insights</div>
                  <div className="text-xs text-gray-400">Weekly snapshot</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Visual / Dashboard Mock */}
          <div className="relative">
            <div className="rounded-2xl p-6 bg-gradient-to-br from-white/3 to-white/5 border border-white/6 shadow-2xl">
              {/* Mini dashboard mock */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-gray-300">Today</div>
                  <div className="text-xl font-semibold">3 of 5 habits</div>
                </div>
                <div className="text-sm text-gray-400">Streak: <span className="text-green-400 font-semibold">5</span></div>
              </div>

              <div className="space-y-3">
                {["Drink Water", "Read 10 pages", "Gym"].map((t, i) => (
                  <div key={t} className={`flex items-center justify-between p-3 rounded-lg ${i === 1 ? "bg-white/5" : "bg-white/2"} `}>
                    <div>
                      <div className="text-sm font-medium">{t}</div>
                      <div className="text-xs text-gray-400">🔥 {i + 1}-day streak</div>
                    </div>
                    <div className={`${i === 0 ? "text-green-400" : "text-gray-400"}`}>
                      {i === 0 ? <Check /> : <div className="w-4 h-4 rounded-full border border-white/10" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <div className="h-2 w-full bg-white/6 rounded overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: "60%" }} />
                </div>
                <div className="mt-2 text-xs text-gray-400">60% complete</div>
              </div>
            </div>

            {/* glow */}
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-green-500/8 to-transparent blur-2xl pointer-events-none" />
          </div>
        </header>

        {/* FEATURES */}
        <section id="features" className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Sparkles size={20} className="text-green-400" />}
            title="Habit Tracking"
            desc="Create, track and complete daily or weekly habits with a simple checklist UI."
          />
          <FeatureCard
            icon={<Flame size={20} className="text-orange-400" />}
            title="Streak System"
            desc="Streaks motivate continuity — watch your streak grow and keep the momentum."
          />
          <FeatureCard
            icon={<BarChart2 size={20} className="text-green-400" />}
            title="Weekly Insights"
            desc="See weekly progress at a glance with compact snapshots and trends."
          />
        </section>

        {/* STREAK SHOWCASE */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 p-6 rounded-xl bg-gradient-to-br from-white/3 to-white/5 border border-white/6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-green-500 p-3 text-black">
                <Flame />
              </div>
              <div>
                <div className="text-lg font-bold">Your streak is getting stronger</div>
                <div className="text-sm text-gray-300 max-w-xl">Small, consistent wins stack up. GoalSage keeps your streaks visible and rewarding — making habits stick.</div>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <div className="p-4 rounded-lg bg-white/5 flex-1">
                <div className="text-sm text-gray-300">Longest streak</div>
                <div className="text-2xl font-semibold">18 days</div>
              </div>
              <div className="p-4 rounded-lg bg-white/5 flex-1">
                <div className="text-sm text-gray-300">This week</div>
                <div className="text-2xl font-semibold">12 completions</div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-white/3 to-white/5 border border-white/6 text-center">
            <div className="text-sm text-gray-300">Try the AI Coach</div>
            <div className="text-2xl font-bold mt-2">Get personalized help</div>
            <p className="text-sm text-gray-400 mt-2">Short habit tips based on your recent activity — small nudges that work.</p>
            <div className="mt-4">
              <button className="px-4 py-2 rounded-2xl bg-green-500 text-black font-semibold hover:bg-green-600">Open AI Coach</button>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="mt-12">
          <h3 className="text-2xl font-bold mb-6">Loved by builders</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Testimonial
              quote="GoalSage made consistency simple. My daily routine finally stuck."
              name="Aisha R."
              role="Product Designer"
            />
            <Testimonial
              quote="The streaks are addictive (in a good way). I built momentum in two weeks."
              name="Ravi K."
              role="Freelancer"
            />
            <Testimonial
              quote="Lightweight and fast. The AI tips are surprisingly helpful."
              name="Sofia M."
              role="Student"
            />
          </div>
        </section>

        {/* PRICING PREVIEW */}
        <section id="pricing" className="mt-12">
          <h3 className="text-2xl font-bold mb-6">Pricing</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-white/3 to-white/5 border border-white/6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold">Free</div>
                  <div className="text-sm text-gray-400">Perfect to get started</div>
                </div>
                <div className="text-2xl font-bold">₹0</div>
              </div>

              <ul className="mt-4 space-y-3 text-sm text-gray-300">
                <li>✅ Track unlimited habits</li>
                <li>✅ Daily checklist</li>
                <li className="text-gray-500">❌ AI insights (premium)</li>
              </ul>

              <div className="mt-6">
                <button className="w-full px-4 py-2 rounded-2xl border border-white/10 text-sm text-gray-100">Continue with Free</button>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-green-600/10 to-white/5 border border-green-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold">Pro</div>
                  <div className="text-sm text-gray-400">Advanced insights and AI coach</div>
                </div>
                <div className="text-2xl font-bold">₹299 / mo</div>
              </div>

              <ul className="mt-4 space-y-3 text-sm text-gray-300">
                <li>✅ AI Coach & Insights</li>
                <li>✅ Weekly analytics</li>
                <li>✅ Priority features & export</li>
              </ul>

              <div className="mt-6">
                <button className="w-full px-4 py-2 rounded-2xl bg-green-500 text-black font-semibold hover:bg-green-600">Upgrade to Pro</button>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 py-12 border-t border-white/6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg px-3 py-2 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/6">
                <span className="text-green-400 text-lg font-semibold">GoalSage</span>
              </div>
              <div className="text-sm text-gray-400">© {new Date().getFullYear()} GoalSage</div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Contact</a>
            </div>
          </div>
        </footer>
      </div>

      {/* DEMO MODAL */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="max-w-3xl w-full rounded-2xl bg-gray-900 border border-white/6 p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold">GoalSage — Quick Demo</h3>
                <p className="text-gray-400 mt-1">A quick preview of the dashboard and habit flow.</p>
              </div>
              <button
                onClick={() => setShowDemoModal(false)}
                className="text-gray-300 hover:text-white"
                aria-label="Close demo"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-lg p-4 bg-gradient-to-br from-white/3 to-white/5">
                <div className="text-sm text-gray-300">Today</div>
                <div className="text-lg font-semibold mt-2">3 of 5 habits</div>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-md bg-white/6">
                    <div className="text-sm">Drink Water</div>
                    <div className="text-green-400"><Check /></div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-md bg-white/4">
                    <div className="text-sm">Read 10 pages</div>
                    <div className="text-gray-400">—</div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg p-4 bg-white/5">
                <div className="text-sm text-gray-300">Weekly</div>
                <div className="mt-3 flex items-end gap-2">
                  <div className="h-10 w-6 bg-green-500 rounded" />
                  <div className="h-6 w-6 bg-green-500/70 rounded" />
                  <div className="h-8 w-6 bg-green-500/50 rounded" />
                  <div className="h-4 w-6 bg-white/6 rounded" />
                </div>
              </div>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={() => setShowDemoModal(false)}
                className="px-4 py-2 rounded-2xl bg-green-500 text-black font-semibold hover:bg-green-600"
              >
                Close Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Small subcomponents ---------------- */

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string; }) {
  return (
    <div className="p-6 rounded-xl bg-gradient-to-br from-white/3 to-white/5 border border-white/6 hover:shadow-lg transition">
      <div className="flex items-center gap-4">
        <div className="p-2 rounded-md bg-white/5">
          {icon}
        </div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-gray-400">{desc}</div>
        </div>
      </div>
    </div>
  );
}

function Testimonial({ quote, name, role }: { quote: string; name: string; role: string; }) {
  return (
    <div className="p-6 rounded-xl bg-gradient-to-br from-white/3 to-white/5 border border-white/6">
      <div className="flex items-start gap-4">
        <div className="rounded-full bg-white/6 w-12 h-12 flex items-center justify-center">
          <User />
        </div>
        <div>
          <p className="text-gray-200">“{quote}”</p>
          <div className="mt-3">
            <div className="font-semibold">{name}</div>
            <div className="text-sm text-gray-400">{role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
