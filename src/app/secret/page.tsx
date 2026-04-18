"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SecretPage() {
  return (
    <div className="min-h-screen bg-[#080910] text-white flex flex-col items-center justify-center p-4">
      <Link 
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-[#00ffcc] transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back Home</span>
      </Link>

      <div className="text-center max-w-sm w-full">
        <h1 className="text-3xl font-mono font-bold mb-4 text-[#00ffcc]">Secret File</h1>
        <p className="text-gray-400 mb-8 text-sm">
          You have successfully accessed the hidden file.
        </p>
        <div>
          <p className="text-green-400 font-mono text-lg">
            Discord UserName : <span className="text-white">newt3n_neo</span>
          </p>
        </div>
      </div>
    </div>
  );
} 
