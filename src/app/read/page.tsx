import { fetchBooks } from "@/lib/utils/fetchs";

export default async function ReadPage() {

    const books = await fetchBooks();
    if (!books) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <h1 className="text-2xl font-bold">Error fetching books</h1>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex justify-center items-center">
            <h1 className="text-2xl font-bold">Read Page</h1>
        </div>
    )
}