import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth"; 

const prisma = new PrismaClient();

export async function DELETE(req: Request) {
  try {
    // 1. Verify the security badge
    const session = await getServerSession();
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // 2. Get the ID of the document the user wants to delete
    const { id } = await req.json();

    // 3. SECURE DELETE: Tell Prisma to delete the file, but ONLY if the userId matches!
    const deletedDoc = await prisma.document.deleteMany({
      where: {
        id: id,
        userId: user.id, // This prevents hackers from deleting other people's files
      },
    });

    // If no files were deleted (because the ID was wrong or it wasn't their file)
    if (deletedDoc.count === 0) {
      return NextResponse.json({ error: "Document not found or unauthorized" }, { status: 403 });
    }

    return NextResponse.json({ success: true, message: "Document deleted securely" });
  } catch (error) {
    return NextResponse.json({ error: "Server error while deleting." }, { status: 500 });
  }
}