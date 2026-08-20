"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/");
  }, [router]);

  // Minimal branded screen shown briefly during redirect
  return (
    <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF4769] to-[#FFC837] flex items-center justify-center mx-auto animate-pulse">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6Z" />
            <path d="M4 10h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" />
            <path d="M9 4v4" />
            <path d="M15 4v4" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-[#2D2320]/60">
          Redirecting to Happy Slices…
        </p>
      </div>
    </div>
  );
}
