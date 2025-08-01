import { apiVerse } from "@/lib/definitions";
import { fetchRandomVerse } from "@/lib/utils/fetchs";

export default async function RandomPage() {
    const data: apiVerse | null = await fetchRandomVerse();
    
    if (!data) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <h1 className="text-2xl font-bold">Error fetching random verse</h1>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-2xl font-bold">Random Verse</h1>
            <p className="mt-4">{data.text}</p>
            <p className="mt-2 text-sm text-gray-600">
                {data.book} {data.charapter}:{data.id}
            </p>
        </div>
    )
}