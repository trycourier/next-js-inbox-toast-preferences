"use client";

import { CourierProvider } from "@trycourier/react-provider";
import { useEffect, useState } from "react";

export const CourierWrapper = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchToken = async () => {
      try {
        const res = await fetch("/api/token");
        if (!res.ok) {
          throw new Error(`Token request failed: ${res.status}`);
        }
        
        const data = await res.json();
        if (!data.token || !data.userId) throw new Error("No token returned");
        if (!mounted) return;
        setToken(data.token);
        setUserId(data.userId);
      } catch (err) {
        console.error("❌ Failed to load Courier token:", err);
        if (mounted) {
          setToken(null);
          setUserId(null);
        }
      }
    };

    fetchToken();

    return () => {
      mounted = false;
    };
  }, []);

  if (!token || !userId) {
    return <div style={{ padding: 16 }}>Loading Courier...</div>;
  }

  return (
    <CourierProvider 
      userId={userId} 
      authorization={token}
      clientKey={process.env.NEXT_PUBLIC_COURIER_CLIENT_KEY}
      tenantId={process.env.NEXT_PUBLIC_COURIER_TENANT_ID || undefined}
    >
      {children}
    </CourierProvider>
  );
};