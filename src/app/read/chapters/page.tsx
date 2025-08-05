'use client'
import { ChapterType, VerseType } from "@/lib/definitions";
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react";

export default function chapterPage()  {
    const searchParams = useSearchParams();

    
    // Get book from search params
    const book = searchParams.get("book");
    // Ensure book and chapter are provided
    if (!book) {
        return <div className="text-xl text-center w-full h-full flex justify-center items-center">Book not found</div>;
    }
    // Get chapter from search params
    const chapter = searchParams.get("chapter");
    // Ensure chapter is provided
    if (!chapter) {
        return <div className="text-xl text-center w-full h-full flex justify-center items-center">Chapter not found</div>;
    }
    // Optional: Get verse if provided
    const verse = searchParams.get("verse");

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<{error: string} | null>(null)
    const [verseData, setVerseData] = useState<VerseType>()
    const [chapterData, setChapterData] = useState<ChapterType>([])

    useEffect(() => {
        const fetchChapterData = async () => {
            setLoading(true)
            if (!verse) {
                // Fetch chapter data without verse
                const response = await fetch(`/api/books/${book}/${chapter}`);
                if (response.ok) {
                    const data = await response.json();
                    setChapterData(data);
                } else {
                    setError({
                        error: response.statusText
                    })
                    setLoading(false)

                }
                setLoading(false)
                return;
            }
            const response = await fetch(`/api/books/${book}/${chapter}/${verse}`);
            if (response.ok) {
                const data = await response.json();
                setVerseData(data);
                setLoading(false)
            } else {
                setError({
                    error: response.statusText
                })
                setLoading(false)
            }
        };
        fetchChapterData();
    }, [chapter]);

    if (loading) {
        return (
            <div className="w-full h-screen">
                <div className="rounded-full bodrder border-solid border-blue-500 animate-spin"/>
            </div>
        )
    }

    if (error || (!verseData && !chapterData)) return (
        <h1>
            {error ? error.error : "Fail fetch"}
        </h1>
    )

    if (verseData) {
        return ( 
            <div>
                <h1>Book: {book} Chapter: {chapter} Verse: {verse}</h1>
                <span>
                    <strong>{verseData.text} </strong>{verseData.text}
                </span>
            </div>
        )
    }

    return (
        <div>
            <h1>Book: {book} Chapter: {chapter}</h1>
            <p>
                {chapterData.map((verse) => (
                    <span key={verse._id}>
                        {verse.text}{" "}
                    </span>
                ))}
            </p>
        </div>
    );
}
