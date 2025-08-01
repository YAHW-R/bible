import { fetchVersesByIds } from "@/lib/services/data";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    
    const searchParams = new URL(req.url).searchParams;
    const idsParam = searchParams.get("data");
    const ids = idsParam ? idsParam.split(",").map(id => parseInt(id, 10)) : [];
    if (ids.length === 0) {
        return NextResponse.json({ error: "No IDs provided" }, { status: 400 });
    }
    if (ids.some(isNaN)) {
        return NextResponse.json({ error: "Invalid IDs provided" }, { status: 400 });
    }

    try {
        const verses = await fetchVersesByIds(ids);
        return NextResponse.json({ verses }, { status: 200 });
    } catch (error) {
        console.error("Error fetching verses:", error);
        return NextResponse.json({ error: "Failed to fetch verses" }, { status: 500 });
    }
}