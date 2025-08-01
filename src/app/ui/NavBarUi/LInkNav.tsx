import Link from "next/link"

const LinkNav = ({href, name, minName, isOpen}:{href:string, name:string, minName:string, isOpen:boolean}) => (

    <li className="w-full py-3">
        <Link href={href} className="block w-full py-3 rounded-lg border-2 border-solid border-gray-800 text-center">{isOpen ? name : minName}</Link>
    </li>
)

export default LinkNav