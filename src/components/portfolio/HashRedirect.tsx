"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const checkAndRedirect = () => {
      if (window.location.hash === "#secret") {
        router.push("/secret");
      }
    };

    // Check immediately on mount
    checkAndRedirect();

    // Also check on hashchange in case they navigate without reloading
    window.addEventListener("hashchange", checkAndRedirect);
    return () => window.removeEventListener("hashchange", checkAndRedirect);
  }, [router]);

  return null;
}
