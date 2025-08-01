'use client'
import { useState, FormEvent, ChangeEvent } from "react"
import { useRouter } from "next/navigation"
import { VerseType, ApiResponse } from "@/lib/definitions"
import { transformVerseToIdArray } from "@/lib/utils/utils"

const Search = ({className}:{className:string}) => {

    //use router to navigate to the search page
    const router = useRouter()

    // constans for de fecth to api/serch/[text]
    const [isLoading, setIsLoading] = useState<boolean | null>(null)
    const [error, setError] = useState<string>()

    //function to fetch
    const fetching = async (text:string) => {
        setIsLoading(true)
        try {
            const res = await fetch(`api/search/${text}`)
            if(!res.ok) throw new Error(`${res.status}: ${res.statusText}`)
            const data : ApiResponse = await res.json()
            return data.verses
        } 
        catch (e) {
            setError(e instanceof Error ? e.message : "unknowed error")
        }
        setIsLoading(false)
        return []
    }

    //navegate to the search page with the text
    const navigateToSearch = (data: VerseType[]) => {
        if(data.length === 0) {
            console.log(data)
            alert("no results found")
            return
        }
        // Transform the verses to an array of IDs
        const verseIds = transformVerseToIdArray(data)
        // Navigate to the search page with the verse IDs as query parameters
        router.push(`/search?data=${JSON.stringify(verseIds)}&error=${error || ""}`)
    } 

    //text the form
    const [text, setText] = useState<string>()

    //to change the search bar
    const handleChange = (event:ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target
        setText(value)
    }

    // submit the search bar text and use the fetch function
    const handleSumbit = async (event:FormEvent) => {
        event.preventDefault()
        if(!text) {
            alert('if you want search you need write anything')
            return
        }
        const data = await fetching(text)
        if(data.length === 0) {
            console.log(data)
            alert("no results found")
            return
        }
        navigateToSearch(data)
        setText("") // clear the input after submit
    }

    return (
        <form onSubmit={handleSumbit} className={`w-4/5 mx-auto h-10 flex ${className}`}>
            <input type="text" key={'inputSeach'} name="inputSerach" onChange={handleChange} className="w-3/4 sm:w-9/10 h-full px-3 py-1 rounded-lg text-gray-400 border border-gray-400 focus:border-gray-300 focus:ring-gray-300 focus:outline-none" placeholder="search"/>
            <button type="submit" className={`cursor-pointer w-1/4 sm:w-1/10 h-full flex justify-center align-middle`}>
                <img src="/icons/search.svg" alt="lupa icon" className={isLoading ? "hidden" : ""}/>
                <div className={`animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 ${!isLoading ? "hidden" : ""}`} />
            </button>
        </form>
    )
}
export default Search