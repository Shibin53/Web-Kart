"use client";

import { useState } from "react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginRole, setLoginRole] = useState("client");

  const handleQuickLogin = (role: string) => {
    setLoginRole(role);
    if (role === "seller") {
      setEmail("seller@example.com");
      setPassword("seller123");
    } else {
      setEmail("client@example.com");
      setPassword("client123");
    }
  };

  return (
    <main className="min-h-screen bg-[#fff8d6] px-6 py-16">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-yellow-200 bg-white shadow-sm">
        <div className="grid lg:grid-cols-2">
          <div className="bg-[#fff7b0] p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-yellow-700">Welcome</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">Start selling or buying apps</h1>
            <p className="mt-4 text-slate-600">Create an account to manage your listings, track orders, and access premium features.</p>
          </div>
          <div className="p-8 sm:p-10">
            <div className="flex rounded-xl bg-[#fffaf0] p-1">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium ${isLogin ? "bg-yellow-500 text-slate-900" : "text-slate-600"}`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium ${!isLogin ? "bg-yellow-500 text-slate-900" : "text-slate-600"}`}
              >
                Register
              </button>
            </div>
            {isLogin && (
              <div className="mt-4 flex flex-col gap-3">
                <p className="text-sm text-slate-600">Quick login options</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleQuickLogin("seller")}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium ${loginRole === "seller" ? "border-yellow-500 bg-yellow-50 text-slate-900" : "border-slate-300 bg-white text-slate-600"}`}
                  >
                    Login as a seller
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickLogin("client")}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium ${loginRole === "client" ? "border-yellow-500 bg-yellow-50 text-slate-900" : "border-slate-300 bg-white text-slate-600"}`}
                  >
                    Login as a client
                  </button>
                </div>
              </div>
            )}
            <form className="mt-6 space-y-4">
              {!isLogin && (
                <div>
                  <label className="mb-1 block text-sm text-slate-600">Full name</label>
                  <input
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                    placeholder="Aarav Sharma"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block text-sm text-slate-600">Email</label>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-600">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                  placeholder="••••••••"
                />
              </div>
              <button className="w-full rounded-xl bg-yellow-500 px-4 py-3 font-semibold text-slate-900">
                {isLogin ? "Login to account" : "Create account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
