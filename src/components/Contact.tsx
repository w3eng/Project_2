
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-frame", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-frame",
          start: "top 85%",
        },
      })

      gsap.from(".contact-content", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: ".contact-frame",
          start: "top 85%",
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
    
      ref={ref}
      id="contact-form"
      className="scroll-mt-8 py-32 px-6 max-w-5xl mx-auto scroll-mt-8"
    >
      <div className="contact-frame relative bg-blue-100 border border-neutral-400/30 px-8 py-16 md:px-16 md:py-20">

        {/* Dekoracyjne narożniki */}
        <span className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-neutral-400/60" />
        <span className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-neutral-400/60" />
        <span className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-neutral-400/60" />
        <span className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-neutral-400/60" />

        <div className="contact-content">

          <div className="text-center mb-12">
            <span className="block text-xs uppercase tracking-[0.35em] text-neutral-400 mb-6">
              Porozmawiajmy
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Skontaktuj się ze mną.
            </h2>

            <p className="text-neutral-500 text-base md:text-lg max-w-xl mx-auto">
              Masz pomysł na projekt? Wypełnij formularz,
              a ja skontaktuję się z Tobą.
            </p>
          </div>
          <section id="contact-form3">
          <form
            action="https://formsubmit.co/pawlok250@wp.pl"
            method="POST"
            className="max-w-2xl mx-auto space-y-6"
          >
            <input
              type="hidden"
              name="_subject"
              value="Nowa wiadomość ze strony internetowej"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <div>
              <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-3">
                Imię i nazwisko
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Twoje imię i nazwisko"
                className="w-full bg-white/60 border border-neutral-400/40 px-5 py-4 text-sm outline-none focus:border-neutral-700 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-3">
                Adres e-mail
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="twoj@email.com"
                className="w-full bg-white/60 border border-neutral-400/40 px-5 py-4 text-sm outline-none focus:border-neutral-700 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-3">
                Temat wiadomości
              </label>

              <input
                type="text"
                name="subject"
                required
                placeholder="W czym mogę Ci pomóc?"
                className="w-full bg-white/60 border border-neutral-400/40 px-5 py-4 text-sm outline-none focus:border-neutral-700 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-3">
                Wiadomość
              </label>

              <textarea
                name="message"
                required
                rows={6}
                placeholder="Opisz swój pomysł lub projekt..."
                className="w-full resize-y bg-white/60 border border-neutral-400/40 px-5 py-4 text-sm outline-none focus:border-neutral-700 transition-colors"
              />
            </div>

            <div className="text-center pt-4">
              <button
                type="submit"
                className="px-10 py-5 border border-neutral-400/50 text-sm uppercase tracking-widest hover:bg-neutral-800 hover:text-white transition-all duration-300"
              >
                Wyślij wiadomość →
              </button>
            </div>

          </form>
          </section>
        </div>
      </div>
    </section>
  )
}

export default Contact
