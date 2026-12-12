
const Navbar = () => {
  const links = [
    { name: "Start", href: "/#home" },
    { name: "O mnie", href: "/about2#kim2" },
    { name: "Projekty", href: "/gallery" },
    { name: "Kontakt", href: "/about2" },
  ]

  return (
    <nav className="w-full px-6 pt-8 flex justify-center relative z-50">
      <div className="flex flex-wrap justify-center border border-neutral-400/50 bg-white/40 backdrop-blur-md">

        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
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
          </a>
        ))}

      </div>
    </nav>
  )
}

export default Navbar
