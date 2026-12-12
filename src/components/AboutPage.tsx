
import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const AboutPage = () => {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about2-hero", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })

      gsap.from(".about2-section", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".about2-sections",
          start: "top 85%",
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <main
      ref={ref}
      className="min-h-screen bg-orange-100 px-6 py-32"
    >
      <div className="max-w-6xl mx-auto">

        {/* Główna prezentacja */}
        <section className="about2-hero relative bg-blue-100 border border-neutral-400/30 px-8 py-20 md:px-16 md:py-28">

          <span className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-neutral-400/60" />
          <span className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-neutral-400/60" />
          <span className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-neutral-400/60" />
          <span className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-neutral-400/60" />

          <span className="block text-xs uppercase tracking-[0.35em] text-neutral-400 mb-6">
            Kilka słów o mnie
          </span>

          <h1 className="text-5xl md:text-7xl font-bold text-neutral-900">
            Poznaj mnie.
          </h1>

          <p className="mt-8 max-w-2xl text-neutral-500 text-base md:text-lg leading-relaxed">
            Łączę kreatywność, estetykę i technologię.
            Tworzę rozwiązania internetowe, w których
            wygląd idzie w parze z funkcjonalnością.
          </p>

          <Link
            to="/#contact-form3"
            className="inline-block mt-10 px-8 py-4 border border-neutral-400/50 text-sm uppercase tracking-widest hover:bg-neutral-800 hover:text-white transition-all duration-300"
          >
            Porozmawiajmy →
          </Link>
        </section>

        {/* Sekcje informacyjne */}
        <div className="about2-sections grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">

          {/* Kim jestem */}
          <section id="kim2" className="about2-section relative bg-blue-100 border border-neutral-400/30 p-8 md:p-12">

            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neutral-400/60" />
            <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neutral-400/60" />
            <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neutral-400/60" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neutral-400/60" />

            <span className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              01 / Osobowość
            </span>

            <h2 className="text-3xl font-bold mt-6 mb-6">
              Kim jestem?
            </h2>

            <p className="text-neutral-500 text-base leading-relaxed">
              Jestem artystą malarzem i informatykiem.
              Interesuje mnie połączenie sztuki wizualnej
              z nowoczesnymi możliwościami technologii.
              W swojej pracy stawiam na indywidualne podejście
              i dopracowane detale.
            </p>
          </section>

          {/* Podejście */}
          <section className="about2-section relative bg-blue-100 border border-neutral-400/30 p-8 md:p-12">

            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neutral-400/60" />
            <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neutral-400/60" />
            <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neutral-400/60" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neutral-400/60" />

            <span className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              02 / Filozofia
            </span>

            <h2 className="text-3xl font-bold mt-6 mb-6">
              Moje podejście
            </h2>

            <p className="text-neutral-500 text-base leading-relaxed">
              Wierzę, że dobra strona internetowa powinna
              nie tylko dobrze wyglądać, ale również
              przyciągać uwagę, budować zaufanie i ułatwiać
              kontakt z klientem.
            </p>
          </section>

          {/* Umiejętności */}
          <section className="about2-section relative bg-blue-100 border border-neutral-400/30 p-8 md:p-12">

            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neutral-400/60" />
            <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neutral-400/60" />
            <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neutral-400/60" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neutral-400/60" />

            <span className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              03 / Kompetencje
            </span>

            <h2 className="text-3xl font-bold mt-6 mb-6">
              Co oferuję?
            </h2>

            <ul className="text-neutral-500 text-base leading-relaxed space-y-3">
              <li>— Projektowanie stron internetowych</li>
              <li>— Nowoczesny design i UI</li>
              <li>— Frontend development</li>
              <li>— Indywidualne projekty graficzne</li>
              <li>— Kreatywne rozwiązania wizualne</li>
            </ul>
          </section>

          {/* Współpraca */}
          <section className="about2-section relative bg-blue-100 border border-neutral-400/30 p-8 md:p-12">

            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neutral-400/60" />
            <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neutral-400/60" />
            <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neutral-400/60" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neutral-400/60" />

            <span className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              04 / Współpraca
            </span>

            <h2 className="text-3xl font-bold mt-6 mb-6">
              Stwórzmy coś razem.
            </h2>

            <p className="text-neutral-500 text-base leading-relaxed">
              Każdy projekt zaczyna się od pomysłu.
              Chętnie pomogę przełożyć Twoją wizję
              na estetyczną i funkcjonalną stronę internetową.
            </p>

            <Link
              to="/#contact-form3"
              className="inline-block mt-8 px-8 py-4 border border-neutral-400/50 text-sm uppercase tracking-widest hover:bg-neutral-800 hover:text-white transition-all duration-300"
            >
              Skontaktuj się →
            </Link>
          </section>

        </div>

        {/* Powrót */}
        <div className="flex justify-center mt-16">
          <Link
            to="/Projekt_2/"
            className="px-10 py-5 border border-neutral-400/50 bg-blue-100 text-sm uppercase tracking-widest hover:bg-neutral-800 hover:text-white transition-all duration-300"
          >
            ← Powrót na stronę główną
          </Link>
        </div>

      </div>
    </main>
  )
}

export default AboutPage
