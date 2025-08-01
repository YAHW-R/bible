import { VerseType } from "../definitions";

const transformVerseToIdArray = (verse: VerseType[]): number[] => {
    return verse.map(v => v._id);
}

export {transformVerseToIdArray}