import connect from "../services/connection"
import Verse from "../model/Verse"
import { ChapterType, VerseType, Books } from "../definitions"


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
export { fetchAllVerses, fetchVerseById, fetchVersesByIds, fetchVerses, fetchBooks }