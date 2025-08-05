import { NextResponse } from "next/server";
import { fetchBooks } from "@/lib/services/data";


export async function GET(request: Request) {
    const books = await fetchBooks();
    return NextResponse.json(books);
}