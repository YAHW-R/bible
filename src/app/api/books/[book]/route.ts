import { NextResponse } from "next/server";
import { fetchBookChapters } from "@/lib/services/data";


export async function GET(request: Request, { params }: { params: { book: string } }) {
    const { book } = await params;
    const chapters = await fetchBookChapters(book);
    return NextResponse.json(chapters);
}