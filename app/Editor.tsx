"use client";

import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

export default function Editor() {
  const editor = useCreateBlockNote();

  // This function talks to the API route you just built
  const saveToDatabase = async () => {
    // 1. Grab all the blocks (text, headings, lists) from the editor
    const currentContent = editor.document;
    
    // 2. Send those blocks to your backend
    await fetch("/api/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // We convert the blocks into a JSON string so SQLite can easily store them
      body: JSON.stringify({
        content: JSON.stringify(currentContent), 
      }),
    });
  };

  return (
    <BlockNoteView 
      editor={editor} 
      theme="light" 
      onChange={saveToDatabase} // This tells BlockNote to run our save function whenever you type!
    />
  );
}