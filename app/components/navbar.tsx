"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function navbar() {
  const { data: session } = useSession();

  return (
    // Added a white background, black text, and a shadow so it pops off the screen
    <div className="flex justify-between items-center p-4 border-b border-gray-300 bg-white text-black shadow-md w-full">
      <h1 className="font-bold text-2xl">Structura</h1>
      
      {session ? (
        <div className="flex items-center gap-4">
          <p className="text-sm font-medium">Hello, {session.user?.name}</p>
          <button 
            onClick={() => signOut()} 
            className="px-4 py-2 bg-gray-200 text-black font-semibold rounded-md hover:bg-gray-300 transition"
          >
            Log Out
          </button>
        </div>
      ) : (
        <button 
          onClick={() => signIn("github")} 
          // Changed to a bright blue button so it stands out!
          className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
        >
          Sign In with GitHub
        </button>
      )}
    </div>
  );
}