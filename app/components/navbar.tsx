"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <div className="flex justify-between items-center p-4 border-b border-gray-200">
      <h1 className="font-bold text-xl">Structura</h1>
      
      {/* If the user is logged in, show their name and a Logout button */}
      {session ? (
        <div className="flex items-center gap-4">
          <p className="text-sm text-gray-600">Hello, {session.user?.name}</p>
          <button 
            onClick={() => signOut()} 
            className="px-4 py-2 bg-gray-200 text-black rounded-md hover:bg-gray-300 transition"
          >
            Log Out
          </button>
        </div>
      ) : (
        {/* If the user is NOT logged in, show the Login button */}
        <button 
          onClick={() => signIn("github")} 
          className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition"
        >
          Sign In with GitHub
        </button>
      )}
    </div>
  );
}