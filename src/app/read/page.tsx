'use client'

import { ChangeEvent, useEffect, useState } from "react";
import SelectedChapter from "../ui/SelectedChapter";

export default function ReadPage() {

    const [books, setBooks] = useState<string[]>([]);
    useEffect(() => {
        const fetchBooks = async () => {
            const response = await fetch('/api/books');
            if (!response.ok) {
                console.error("Failed to fetch books");
                return;
            }
            const data = await response.json();
            setBooks(data);
        };
        fetchBooks();
    }, []);


    if (!books) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <h1 className="text-2xl font-bold">Error fetching books</h1>
            </div>
        );
    }

    const [book, selectedBook] = useState<string>(books[0]);

    const handleBookChange = (e: ChangeEvent<HTMLSelectElement>) => {
        selectedBook(e.target.value);
    }

    const [chapters, setChapters] = useState<string[]>([]);

    const clickbutton = async () => {
        const response = await fetch(`/api/books/${book}`);
        if (!response.ok) {
            console.error("Failed to fetch chapters for the selected book");
            return;
        }
        const chapters = await response.json();
        setChapters(chapters);
    }

    return (
        <div className="w-full h-full flex items-center flex-col gap-4">
            <h1 className="text-2xl font-bold">Read Page</h1>
            <select value={book} onChange={handleBookChange} name="books" id="books" className="ml-4 p-2 border rounded">
                {books.map((book) => (
                    <option key={books.indexOf(book)} value={book} className="p-2 bg-background border border-solid border-white">
                        {book}
                    </option>
                ))}
            </select>

            <button onClick={clickbutton} >
                Abrir
            </button>

            {chapters.length > 0 && <SelectedChapter book={book} chapters={chapters} />}
        </div>
    )
}