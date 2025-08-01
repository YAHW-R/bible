import { IVerse } from "./model/Verse"


export type VerseType = IVerse

export type ChapterType = VerseType[]


export type ApiResponse = {
    verses: VerseType[]
}
export type ApiError = {
    message: string
}

export type Books = string[]

export type apiVerse = {
    id: number,
    book: string,
    charapter: number,
    text: string,
}