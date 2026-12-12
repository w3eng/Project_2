
import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"

const Hero = () => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-frame", {
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })

      gsap.from(".hero-title", {
        y: 80,
        opacity: 0,
        duration: 1,
        delay: 0.2,
      })

      gsap.from(".hero-sub", {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.4,
      })

      gsap.from(".hero-button", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
    >
      <div className="bg-gray-100 hero-frame relative w-full max-w-6xl border border-neutral-400/30 px-8 py-20 md:px-20 md:py-32">

        {/* Dekoracyjne narożniki */}
        <span className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-neutral-400/60" />

        <span className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-neutral-400/60" />

        <span className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-neutral-400/60" />

        <span className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-neutral-400/60" />

        {/* Tytuł */}
        <h1 className="hero-title text-5xl md:text-7xl font-bold">
          Kreatywny produkt dla Twojej Firmy.
        </h1>

        {/* Podtytuł */}
        <p className="hero-sub mt-6 text-neutral-400 max-w-xl mx-auto">
          Estetyka, styl, przyciąganie uwagi.
        </p>

        {/* Przycisk */}
        <div className="hero-button mt-12">
          <Link
            to="/Projekt_2/about2"
            className="inline-block border border-neutral-400/50 px-8 py-4 text-sm uppercase tracking-widest hover:bg-neutral-200 hover:text-neutral-900 transition-all duration-300"
          >
            Rozpocznij współpracę
          </Link>
        </div>

      </div>
    </section>
  )
}

export default Hero
