import search from "@/lib/services/search";
import { NextResponse } from "next/server"; 
import { VerseType } from "@/lib/definitions";


export async function GET(
    req: Request,
    { params }: {params: {text:string}}
) {
    const { text } = await params
    if(text === undefined) {
        return NextResponse.json({ error: "the text is undefinded" }, { status: 400 })
    }
    if(typeof text !== "string") {
        return NextResponse.json({ error: "the text must be string" }, { status: 400 })
    }
    const dbResponse = await search(text as string);

    if (typeof dbResponse === "string") {
        console.log(dbResponse)
        return NextResponse.json({error: dbResponse}, {status: 404})
    }
    return NextResponse.json({ verses: dbResponse as VerseType[]}, {status: 200})
}