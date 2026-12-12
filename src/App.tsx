
import { useEffect,
  useState
 } from "react"
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom"
import { useLocation } from "react-router-dom"
import Navbar from "./components/navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Works from "./components/Works"
import Contact from "./components/Contact"
import Gallery from "./components/Gallery"
import AboutPage from "./components/AboutPage"


// Obsługa przewijania do kotwic po zmianie strony

//
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    })
  }, [pathname])

  return null
}

function ScrollToAnchor() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return

    let frame1: number
    let frame2: number

    frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        const element = document.getElementById(
          decodeURIComponent(hash.slice(1))
        )

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      })
    })

    return () => {
      cancelAnimationFrame(frame1)
      cancelAnimationFrame(frame2)
    }
  }, [pathname, hash])

  return null
}

function Home() {
  return (
    <>
      <Hero />
      <Works />
      <About />
      <Contact />
    </>
  )
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Przewiń do góry"
      title="Przewiń do góry"
      className="fixed bottom-8 right-8 z-[100] w-14 h-14 border border-neutral-400/60 bg-blue-100/90 backdrop-blur-md text-neutral-800 text-2xl hover:bg-neutral-800 hover:text-white transition-all duration-300"
    >
      ↑
    </button>
  )
}

function App() {
  return (
    <BrowserRouter basename="/Projekt_2">
        <ScrollToTop />
  <ScrollToAnchor />
  <ScrollToTopButton />

  <div className="bg-green-200 text-black text-2xl min-h-screen">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about2" element={<AboutPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
