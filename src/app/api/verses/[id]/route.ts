import {NextResponse} from "next/server";
import { fetchVerseById } from "@/lib/services/data";
import { VerseType } from "@/lib/definitions";

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const { id } = await params;

    if (!id) {
        return NextResponse.json({ error: "No verse ID provided" }, { status: 400 });
    }

    try {
        const verse: VerseType | null = await fetchVerseById(Number(id));
        if (!verse) {
            return NextResponse.json({ error: "Verse not found" }, { status: 404 });
        }
        return NextResponse.json({ verse });
    } catch (error) {
        console.error("Error fetching verse:", error);
        return NextResponse.json({ error: "Failed to fetch verse" }, { status: 500 });
    }
}