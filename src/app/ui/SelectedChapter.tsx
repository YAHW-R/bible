'use client'
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function SelectedChapter({ chapters, book }: { chapters: string[], book: string }) {
    const [selectedChapter, setSelectedChapter] = useState<string>(chapters[0]);
    const [useVerse, setUseVerse] = useState<{ use: boolean, verse: number }>({ use: false, verse: 0 });

    // Use the router to navigate to the selected chapter
    const router = useRouter();

    const navigateToChapter = (chapter: string, verse: { use: boolean, verse: number }) => {
        // Logic to navigate to the selected chapter
        router.push(`read/chapters/?book=${book}&chapter=${chapter}&verse=${verse.use ? verse.verse : ""}`);
    }

    return (
        <div className="w-full h-full flex items-center flex-col gap-4">
            <select name="chapters" id="chapters" value={selectedChapter} onChange={(e) => setSelectedChapter(e.target.value)}>
                {chapters.map((chapter) => (
                    <option key={chapters.indexOf(chapter)} value={chapter} className="p-2 bg-background border border-solid border-white">
                        {chapter}
                    </option>
                ))}
            </select>
            <div className="flex items-center gap-2">
                <input type="checkbox" id="useVerse" checked={useVerse.use} onChange={(e) => setUseVerse({ use: e.target.checked, verse: useVerse.verse })} />
                <label htmlFor="useVerse">Sala el Versiculo ?</label>
                {useVerse.use && (
                    <input type="number" value={useVerse.verse} onChange={(e) => setUseVerse({ use: true, verse: Number(e.target.value) })} />
                )}
                <button onClick={() => navigateToChapter(selectedChapter, useVerse)} className="p-2 bg-blue-500 text-white rounded">
                    Go
                </button>
            </div>
        </div>
    )
}