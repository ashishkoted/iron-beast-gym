import { useState } from "react"
import { FaBars, FaTimes, FaDumbbell } from "react-icons/fa"

function Navbar() {
  const [open, setOpen] = useState(false)

  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Plans", link: "#plans" },
    { name: "Trainers", link: "#trainers" },
    { name: "Contact", link: "#contact" }
  ]

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="flex items-center gap-2 text-2xl font-bold text-red-500">
          <FaDumbbell />
          Iron Beast
        </h1>

        <ul className="hidden md:flex gap-8 font-semibold">
          {navItems.map((item, index) => (
            <li key={index}>
              <a href={item.link} className="text-white hover:text-red-500 transition">
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:block bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl font-bold"
        >
          Join Now
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-white"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black px-6 pb-6">
          <ul className="flex flex-col gap-5 font-semibold">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.link}
                  onClick={() => setOpen(false)}
                  className="hover:text-red-500 transition"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-block mt-5 bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl font-bold"
          >
            Join Now
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar