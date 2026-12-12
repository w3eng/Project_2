
import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import gsap from "gsap"

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-frame", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-frame",
          start: "top 85%",
        },
      })

      gsap.from(".about-content", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: ".about-frame",
          start: "top 85%",
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={ref}
      className="py-32 px-6 max-w-5xl mx-auto"
    >
      <div className="bg-blue-100 about-frame relative border border-neutral-400/30 px-8 py-16 md:px-16 md:py-20 text-center">

        <span className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-neutral-400/60" />
        <span className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-neutral-400/60" />
        <span className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-neutral-400/60" />
        <span className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-neutral-400/60" />

        <div className="about-content">

          <span className="block text-xs uppercase tracking-[0.35em] text-neutral-400 mb-6">
            Poznaj możliwości
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            O Mnie
          </h2>

          <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Jestem Artystą Malarzem i Informatykiem. Sprawdź co przygotowałem dla Ciebie!
          </p>

          <Link
            to="/Projekt_2/gallery"
            className="inline-block mt-10 px-8 py-4 border border-neutral-400/50 text-sm uppercase tracking-widest text-neutral-800 hover:bg-neutral-800 hover:text-white transition-all duration-300"
          >
            Zobacz galerię →
          </Link>

        </div>
      </div>
    </section>
  )
}

export default About
