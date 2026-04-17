"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { useEffect } from "react";
import { usePrivy } from "@privy-io/react-auth";

function UserSync() {
  const { ready, authenticated, getAccessToken } = usePrivy();

  useEffect(() => {
    if (!ready || !authenticated) return;
    (async () => {
      try {
        const token = await getAccessToken();
        if (!token) return;
        await fetch("/api/auth", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (err) {
        console.error("Failed to sync user", err);
      }
    })();
  }, [ready, authenticated, getAccessToken]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

  if (!appId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center">
        <div className="max-w-md space-y-3">
          <h1 className="text-xl font-semibold">Privy not configured</h1>
          <p className="text-sm text-neutral-400">
            Set <code className="bg-white/10 px-1 rounded">NEXT_PUBLIC_PRIVY_APP_ID</code>{" "}
            in <code className="bg-white/10 px-1 rounded">.env.local</code> (see SETUP.md).
          </p>
        </div>
      </div>
    );
  }

  return (
    <PrivyProvider
      appId={appId}
      config={{
        loginMethods: ["email", "google"],
        appearance: {
          theme: "dark",
          accentColor: "#8b5cf6",
          showWalletLoginFirst: false,
        },
        embeddedWallets: {
          ethereum: { createOnLogin: "users-without-wallets" },
        },
      }}
    >
      <UserSync />
      {children}
    </PrivyProvider>
  );
}
