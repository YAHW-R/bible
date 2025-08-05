import { fetchBookChapterById } from "@/lib/services/data";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: { book: string, chapter: string } }) {
    const { book, chapter } = await params;

    // Validate book
    if (!book) {
        return NextResponse.json({ error: "No book provided" }, { status: 400 });
    }

    // Validate chapter
    if (!chapter) {
        return NextResponse.json({ error: "No chapter provided" }, { status: 400 });
    }

    try {
        // Fetch chapter data from your database or service
        const response = await fetchBookChapterById(book, parseInt(chapter));
        if (!response || response.length === 0) {
            return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
        }

        // Return the chapter data
        return NextResponse.json(response, { status: 200 });
    } catch (error) {
        console.error("Error fetching chapter:", error);
        return NextResponse.json({ error: "Failed to fetch chapter" }, { status: 500 });
    }
}