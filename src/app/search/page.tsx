'use client';
import { useSearchParams } from "next/navigation";
import { VerseType } from "@/lib/definitions";
import { useEffect, useState } from "react";

const SearchPage = () => {
    const searchParams = useSearchParams();
    const data = searchParams.get("data") || "[]";
    const verseIds = JSON.parse(data) as number[];
    const error = searchParams.get("error") || "";
    
    const [verses, setVerses] = useState<VerseType[]>([]);
    
    useEffect(() => {
        const fetchData = async () => {
            if (!verseIds ||verseIds.length === 0) {
                setVerses([]);
                return;
            }
            // Fetch verses by IDs
            const result = await fetch(`/api/verses/ids?data=${verseIds.join(",")}`);
            const json = await result.json();
            setVerses(json.verses || []);
        };
        fetchData();
    }, [data]);

    if (error) {
        return <div className="text-xl text-center w-full h-full flex justify-center items-center">Error: {error}</div>;
    }

    return (
        <div>
            <h1>Search Results</h1>
            {verses.map((verse) => (
                <div key={verse._id} className="border-b border-gray-300 py-2 rounded-lg text-center w-full">{verse.text} {verse.book} {verse.chapter}:{verse.verse_id}</div>
            ))}
        </div>
    );
};

export default SearchPage;
