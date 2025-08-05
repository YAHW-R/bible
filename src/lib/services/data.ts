import connect from "../services/connection"
import Verse from "../model/Verse"
import { ChapterType, VerseType, Books } from "../definitions"

// Fetching functions for verses and books
// These functions interact with the database to retrieve verses and books

const fetchAllVerses = async () => {
    await connect()
    const verses: VerseType[] = await Verse.find()
    return verses
}

const fetchVerseById = async (id: number): Promise<VerseType | null> => {
    await connect()
    const verse: VerseType | null = await Verse.findById(id)
    return verse
}

const fetchVersesByIds = async (ids: number[]): Promise<VerseType[]> => {
    await connect()
    const verses: VerseType[] = await Verse.find({ _id: { $in: ids } }).limit(200)
    return verses
}

const fetchVerses = async (bookId: number, chapterId: number) => {
    await connect()
    const chapter: ChapterType = await Verse.find({ book_id: bookId, chapter: chapterId })
    return chapter
}

const fetchBooks = async () => {
    await connect()
    const books: Books = await Verse.distinct("book")
    return books
}

const fetchBookChapters = async (book: string) => {
    await connect()
    const chapters: string[] = await Verse.find({ book: book }).distinct("chapter")
    return chapters
}

const fetchBookChapterById = async (book: string, chapter: number) => {
    await connect()
    const verses: ChapterType = await Verse.find({ book: book, chapter: chapter })
    return verses
}

const fetchBookChapterVersebyId = async (book: string, chapter: number, verse: number) => {
    await connect()
    const resVerse: VerseType | null = await Verse.findOne({book: book, chapter: chapter, verse_id: verse})
    return resVerse

}

const fetchVersesIds = async (book: string, chapter: number) => {
    await connect()
    const response: string[] = await Verse.find({ book: book, chapter: chapter }).distinct("verse_id")
    return response
}

// Exporting the functions for use in other parts of the application
export { fetchAllVerses, fetchVerseById, fetchVersesByIds, fetchVerses, fetchBooks, fetchBookChapters, fetchBookChapterById, fetchBookChapterVersebyId, fetchVersesIds }