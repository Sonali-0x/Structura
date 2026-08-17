import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth"; 
import { z } from "zod"; // 1. Import Zod

const prisma = new PrismaClient();

// 2. Define the strict security rules for the incoming data
const documentSchema = z.object({
  // Must be a string, and max 100,000 characters to prevent database crashing
  content: z.string().max(100000, "Document is too large"),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession();
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized: You must be logged in to save." }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User profile not found in database." }, { status: 404 });
    }

    // 3. Extract the data, but DO NOT trust it yet
    const body = await req.json();

    // 4. Force the incoming data through the Zod security checkpoint
    const validation = documentSchema.safeParse(body);

    // 5. If the data breaks the rules, instantly reject it with a 400 error
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid data format", details: validation.error.format() }, 
        { status: 400 }
      );
    }

    // 6. If it passes, use the safely verified data
    const { content } = validation.data;

    const document = await prisma.document.create({
      data: {
        content: content,
        title: "Untitled Document",
        userId: user.id, 
      },
    });

    return NextResponse.json(document);
  } catch (error) {
    return NextResponse.json({ error: "Server error while saving." }, { status: 500 });
  }
}