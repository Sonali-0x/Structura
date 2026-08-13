"use client"; 

import dynamic from "next/dynamic";

// This explicit .then() guarantees React gets a component, not an object
const DynamicEditor = dynamic(
  () => import("./Editor").then((mod) => mod.default), 
  { ssr: false }
);

export default function Home() {
  return (
    <main className="min-h-screen p-10 max-w-4xl mx-auto mt-10 shadow-lg border rounded-lg bg-white">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Untitled Document</h1>
      
      <DynamicEditor />
    </main>
  );
}