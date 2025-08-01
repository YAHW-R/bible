import next from "next";
import { apiVerse, Books } from "../definitions";


export async function fetchRandomVerse() {
    const apiuri = process.env.API_URI
    if (!apiuri) {
        console.error("API_URI is not defined in the environment variables.");
        return null
    }
    try {
        const res = await fetch(`${apiuri}/verse`, {
            next: {
                revalidate: 60 // Revalidate every 60 seconds
            },
        });
        if (!res.ok) {
            console.error("Failed to fetch data from API.");
            throw new Error(`Error: ${res.status} - ${res.statusText}`);
        }
        const data: apiVerse = await res.json();

        if (!data) {
            console.error("No data received from API.");
            throw new Error("No data received from API.");
        }

        return data
    } catch (error) {
        console.error("Error fetching random verse:", error);
        return null
    }
}

export async function fetchBooks() {
    try {
        const res = await fetch('api/books')
        
        if (!res.ok) {
            console.error("Failed to fetch books from API.");
            throw new Error(`Error: ${res.status} - ${res.statusText}`);
        }

        const data: Books = await res.json();
        return data;
        
    } catch (error) {
        console.error("Error fetching books:", error);
        return null;
    }
}