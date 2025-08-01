
import { VerseType } from "../definitions"
import Verse from "../model/Verse"
import connect from "../services/connection"

const search = async (barString:string) => {
    await connect()
    const res : VerseType[] = await Verse.find({ text: RegExp(barString, "i")  }).limit(100)
    return res.length === 0 ? "not found" : res
}

export default search