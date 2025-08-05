import { NextResponse } from "next/server";
import { fetchBookChapterVersebyId } from "@/lib/services/data";
import { VerseType } from "@/lib/definitions";

export async function GET(request: Request, { params }: { params : { book: string, chapter: string, verse:string}}) {
    const {book, chapter, verse} = await params

    if (!book) {
        return NextResponse.json({ error: "No book provided" }, { status: 400 });
    }

    // Validate chapter
    if (!chapter) {
        return NextResponse.json({ error: "No chapter provided" }, { status: 400 });
    }

    //Validate verse
    if(!verse) {
        return NextResponse.json({ error: "No verse provided"}, {status: 400})
    }
    try {
        const response: VerseType | null = await fetchBookChapterVersebyId(book, Number(chapter), Number(verse))
        if(!response) {
            return NextResponse.json({ error: "Verse not found" }, { status: 404 });
        }

        return NextResponse.json(response, { status: 200 })
    }
    
    catch (error) {
        console.error("Error fetching chapter:", error);
        return NextResponse.json({ error: "Failed to fetch verse" }, { status: 500 });
    }
    

}