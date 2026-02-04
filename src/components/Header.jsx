import { TextAlignJustify, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className="w-full bg-slate-900 text-white flex items-center px-3 md:px-6 h-16">

      <TextAlignJustify
        className="text-black md:hidden"
        width={32}
        height={32}
      />

      <div className="flex flex-1 mx-3 md:mx-10 max-w-md">
        <input
          className="w-full border p-2 rounded-tl-lg rounded-bl-lg text-sm"
          type="text"
          placeholder="Search..."
        />
        <button className="border rounded-tr-lg rounded-br-lg border-l-0 px-3 bg-white">
          <Search size={18} className='text-black' />
        </button>
      </div>

      <div className="hidden md:flex flex-1 justify-around items-center text-lg rounded-lg py-2">
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/service"}>Service</Link>
        <Link to={"/contact"}>ContactUs</Link>
        <Link to={"/login"}>Login</Link>
        
      </div>

    </div>
  )
}

export default Header
