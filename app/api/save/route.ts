import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function POST(request: Request) {
  try {
    // 1. Grab the JSON data sent from your BlockNote editor
    const body = await request.json();
    
    // 2. Look in the database to see if a document already exists
    let document = await prisma.document.findFirst();

    if (document) {
      // If a document exists, UPDATE it with the new text
      document = await prisma.document.update({
        where: { id: document.id },
        data: { content: body.content },
      });
    } else {
      // If no document exists yet, CREATE a brand new one
      document = await prisma.document.create({
        data: { content: body.content },
      });
    }

    // 3. Tell the frontend that the save was successful!
    return NextResponse.json({ success: true, document });
    
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Failed to save document" }, { status: 500 });
  }
}