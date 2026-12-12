
import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"

import image1 from "./images/1.jpg"
import image2 from "./images/2.jpg"
import image3 from "./images/3.jpg"

const Works = () => {
  const ref = useRef<HTMLElement>(null)

  const projects = [
    {
      number: "01",
      title: "Obraz olejny, akwarelowy, akrylowy",
      image: image3,
      description: "Wyjątkowe dzieło dla Ciebie.",
    },
    {
      number: "02",
      title: "Nowoczesny design",
      image: image1,
      description: "Ilustracje w nowoczesnym, przemyślanym stylu.",
    },
    {
      number: "03",
      title: "Kreatywne rozwiązania",
      image: image2,
      description:
        "Grafika komputerowa dopasowana do charakteru Twojej marki.",
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".works-title", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })

      gsap.from(".work-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.3,
        clearProps: "all",
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="works"
      ref={ref}
      className="py-32 px-6 max-w-7xl mx-auto"
    >
      <div className="works-title text-center mb-16">
        <span className="block text-xs uppercase tracking-[0.35em] text-neutral-400 mb-6">
          Portfolio
        </span>

        <h2 className="text-3xl md:text-5xl font-bold">
          Projekt skrojony pod Ciebie
        </h2>

        <p className="text-neutral-400 mt-6 max-w-xl mx-auto">
          Każdy projekt to indywidualne podejście,
          estetyka i rozwiązania dopasowane do Twojej firmy.
        </p>
      </div>

      <div className="works-grid grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.number}
            className="bg-gray-100 work-card relative border border-neutral-400/30 p-6 transition-all duration-300 hover:border-neutral-300/70"
          >
            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neutral-400/60" />
            <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neutral-400/60" />
            <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neutral-400/60" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neutral-400/60" />

            <Link
              to="/gallery"
              className="block h-64 overflow-hidden mb-8 cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </Link>

            <span className="text-xs text-neutral-500 tracking-widest">
              {project.number}
            </span>

            <h3 className="text-xl font-semibold mt-3 mb-4">
              {project.title}
            </h3>

            <p className="text-neutral-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Works
