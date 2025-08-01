'use client'
import { useState } from "react"
import LinkNav from "./NavBarUi/LInkNav"

export default function NavBar() {
    const [isOpen, setIsOpen] = useState(true)
    const toogleNav = () => setIsOpen(!isOpen)
    return (
        <nav className={`${isOpen ? "fixed w-[100%] sm:w-[25%]" : "static w-[25%] sm:w-[6.25%]"} sm:static h-screen bg-gray-700 mr-2 transition-all duration-500 ease-in-out`}>
            <div className="w-full h-1/3 flex flex-row-reverse">
                <div className="w-10 h-10  rounded-full bg-black m-2" onClick={toogleNav}></div>
            </div>
            <ol className="w-[90%] mx-auto h-2/3 flex flex-col gap-3">
                <LinkNav href="/" name="Inicio" minName="I" isOpen={isOpen} />
                <LinkNav href="/read" name="Leer" minName="L" isOpen={isOpen} />
                <LinkNav href="/random" name="Aleatorio" minName="A" isOpen={isOpen} />
            </ol>
        </nav>
    )
}