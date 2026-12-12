
import { Link, useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate()

  const links = [
    { name: "Start", href: "/", hash: "home" },
    { name: "O mnie", href: "/about2", hash: "kim2" },
    { name: "Projekty", href: "/gallery" },
    { name: "Kontakt", href: "/about2", hash: "contact-form" },
  ]

  return (
    <nav className="w-full px-6 pt-8 flex justify-center relative z-50">
      <div className="flex flex-wrap justify-center border border-neutral-400/50 bg-white/40 backdrop-blur-md">

        {links.map((link) => (
          <Link
            key={link.name}
            to={{
              pathname: link.href,
              hash: link.hash ? `#${link.hash}` : "",
            }}
            onClick={(e) => {
              if (link.href === "/" && window.location.pathname.endsWith("/Projekt_2/")) {
                e.preventDefault()
                navigate("/")
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
            }}
            className="
              px-7 py-4
              text-sm tracking-widest uppercase
              text-neutral-800
              border-r border-neutral-400/40
              last:border-r-0
              transition-colors duration-300 ease-in-out
              hover:bg-neutral-800
              hover:text-white
            "
          >
            {link.name}
          </Link>
        ))}

      </div>
    </nav>
  )
}

export default Navbar
