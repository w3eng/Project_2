
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"

import image1 from "./images/1.jpg"
import image2 from "./images/2.jpg"
import image3 from "./images/3.jpg"
import image4 from "./images/4.jpg"

const images = [
  {
    src: image4,
    title: "Nowoczesna przestrzeń",
    category: "Styl jedyny w swoim rodzaju",
    size: "large",
  },
  {
    src: image3,
    title: "Minimalizm",
    category: "Design",
    size: "small",
  },
  {
    src: image2,
    title: "Nieoczywista przestrzeń pracy",
    category: "Wyjątkowe ilustracje",
    size: "small",
  },
  {
    src: image1,
    title: "Elegancja detalu",
    category: "Inspiracje",
    size: "large",
  },
]

const Gallery = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-header", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })

      gsap.from(".gallery-item", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        delay: 0.2,
        ease: "power3.out",
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedImage === null) return

      if (event.key === "Escape") {
        setSelectedImage(null)
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((prev) =>
          prev === null ? null : (prev + 1) % images.length
        )
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage])

  return (
    <section
      ref={ref}
      className="min-h-screen bg-green-300 px-6 py-32"
    >
      <div className="max-w-6xl mx-auto">

        {/* Nagłówek */}
        <div className="gallery-header relative bg-gray-100 border border-neutral-400/30 px-8 py-16 md:px-16 mb-12">

          <span className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-neutral-400/60" />
          <span className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-neutral-400/60" />
          <span className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-neutral-400/60" />
          <span className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-neutral-400/60" />

          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-5">
            Wybrane realizacje
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-neutral-900">
            Galeria.
          </h1>

          <p className="mt-6 text-neutral-500 max-w-xl">
            Zobacz wybrane projekty i realizacje. Każdy z nich
            opowiada własną historię.
          </p>
        </div>

        {/* Siatka zdjęć */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedImage(index)}
              className={`gallery-item group relative text-left overflow-hidden bg-gray-100 border border-neutral-400/30 ${
                image.size === "large"
                  ? "md:col-span-2"
                  : "md:col-span-1"
              }`}
            >
              <div
                className={`overflow-hidden ${
                  image.size === "large" ? "h-[420px]" : "h-[320px]"
                }`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="relative px-6 py-6">
                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  {image.category}
                </span>

                <h2 className="mt-2 text-2xl font-semibold text-neutral-900">
                  {image.title}
                </h2>

                <span className="absolute top-1/2 right-6 -translate-y-1/2 text-2xl text-neutral-400 group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </div>

              {/* Dekoracyjne narożniki */}
              <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/80 pointer-events-none" />
              <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/80 pointer-events-none" />
            </button>
          ))}

        </div>

        {/* Powrót */}
        <div className="mt-16 flex flex-col items-center gap-8">

          <p className="text-center text-xs uppercase tracking-[0.25em] text-neutral-500">
            Koniec kolekcji
          </p>

          <Link
            to="/"
            className="relative inline-block border border-neutral-400/50 bg-gray-100 px-10 py-5 text-sm uppercase tracking-[0.2em] text-neutral-800 transition-all duration-300 hover:bg-neutral-800 hover:text-white"
          >
            <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neutral-500" />
            <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-neutral-500" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-neutral-500" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neutral-500" />

            ← Powrót na stronę główną
          </Link>

        </div>

      </div>

      {/* Podgląd zdjęcia */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-8 text-white text-4xl"
            aria-label="Zamknij"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedImage(
                (selectedImage - 1 + images.length) % images.length
              )
            }}
            className="absolute left-4 md:left-10 text-white text-4xl"
            aria-label="Poprzednie zdjęcie"
          >
            ‹
          </button>

          <img
            src={images[selectedImage].src}
            alt={images[selectedImage].title}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedImage((selectedImage + 1) % images.length)
            }}
            className="absolute right-4 md:right-10 text-white text-4xl"
            aria-label="Następne zdjęcie"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}

export default Gallery
