"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useCallback, useEffect, useState } from "react";
import { Coins, LogOut } from "lucide-react";

export function Navbar() {
  const { ready, authenticated, user, login, logout, getAccessToken } =
    usePrivy();
  const [coinBalance, setCoinBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchBalance = useCallback(async () => {
    try {
      setLoading(true);
      const token = await getAccessToken();
      if (!token) return;
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = (await res.json()) as { coinBalance: number };
      setCoinBalance(data.coinBalance);
    } finally {
      setLoading(false);
    }
  }, [getAccessToken]);

  useEffect(() => {
    if (ready && authenticated) fetchBalance();
    if (!authenticated) setCoinBalance(null);
  }, [ready, authenticated, fetchBalance]);

  const displayName =
    user?.email?.address ??
    user?.google?.email ??
    (user?.wallet?.address
      ? `${user.wallet.address.slice(0, 6)}…${user.wallet.address.slice(-4)}`
      : "Account");

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-neutral-950/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span className="inline-block h-7 w-7 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500" />
          CipherStakes
        </a>

        <div className="flex items-center gap-3">
          {ready && authenticated ? (
            <>
              <div className="flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-sm font-semibold text-violet-200">
                <Coins className="h-4 w-4" aria-hidden />
                <span className="tabular-nums">
                  {loading && coinBalance === null
                    ? "…"
                    : (coinBalance ?? 0).toLocaleString()}
                </span>
                <span className="text-xs font-medium text-violet-300/80">
                  Coins
                </span>
              </div>
              <div className="hidden text-sm text-neutral-400 sm:block">
                {displayName}
              </div>
              <button
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-neutral-200 hover:bg-white/10"
                aria-label="Log out"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Log out</span>
              </button>
            </>
          ) : (
            <button
              onClick={login}
              disabled={!ready}
              className="rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:from-violet-400 hover:to-fuchsia-400 disabled:opacity-50"
            >
              {ready ? "Sign in" : "Loading…"}
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
