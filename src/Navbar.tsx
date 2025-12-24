
const Navbar = () => {
  return (
    <div>
        <ul className="flex pl-100 gap-30 p-5 bg-blue-900 mt-1 ml-10 mr-10 rounded-full">
            <li className="cursor-pointer hover:bg-blue-600 hover:rounded-2xl p-2 text-white">Home</li>
            <li className="cursor-pointer hover:bg-blue-600 hover:rounded-2xl p-2 text-white">About</li>
            <li className="cursor-pointer hover:bg-blue-600 hover:rounded-2xl p-2 text-white">Services</li>
            <li className="cursor-pointer hover:bg-blue-600 hover:rounded-2xl p-2 text-white">Contact</li>
        </ul>
    </div>
  )
}

export default Navbar
