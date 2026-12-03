import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

import AboutUs from "../components/layout/AboutUs"
import Benefit from "../components/layout/Benefit"
import Hero from "../components/layout/Hero"
import Navbar from "../components/layout/Navbar"
import PopularCategory from "../components/layout/PopularCategory"
import VideoPlayer from "../components/layout/VideoPlayer"
import videobg from '../../assets/img/video.jpeg'
import OurTeachers from "../components/layout/OurTeachers"
import Testimonials from "../components/layout/Testimonials"
import Blog from "../components/layout/Blog"
import Footer from "../components/layout/Foooter"
import shapeimage from '../../assets/img/shape-image.png'
import Facilities from "../components/layout/Facilities"
import SEO from "../components/layout/SEO"
import { Helmet } from "react-helmet-async"
import { Link } from "react-router-dom"
import homeHeroImage from "../../assets/img/homebg.png"

const homeHeroImageUrl = new URL(homeHeroImage, "https://www.royalgemschools.com").href

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 80,
    })
  }, [])

  return (
    <>
          <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "School",
            name: "Royal Gem Mathematical School",
            alternateName: "Royal Gem Schools",
            url: "https://www.royalgemschools.com",
            description: "Royal Gem Mathematical School offers nursery, primary and secondary education in Ikorodu, Lagos and Abuja, Nigeria.",
            image: homeHeroImageUrl,
            telephone: "+2349065650959",
            address: {
              "@type": "PostalAddress",
              streetAddress: "15, Royal Gem Avenue, Ayonnusi Estate, off Sagamu Road",
              addressLocality: "Ikorodu, Lagos State",
              addressCountry: "NG"
            }
          })}
        </script>
      </Helmet>

<SEO
  title="Royal Gem Mathematical School | Ikorodu & Abuja"
  description="Discover Royal Gem Mathematical School, offering nursery, primary and secondary education in Ikorodu, Lagos and Abuja, Nigeria. Explore admissions and school life."
  keywords="Royal Gem Mathematical School, Royal Gem Schools, nursery school Ikorodu, primary school Ikorodu, secondary school Abuja, school admissions Nigeria"
  image={homeHeroImage}
  imageAlt="Royal Gem Mathematical School homepage image"
  url="https://www.royalgemschools.com/"
/>
    <div className="overflow-x-hidden">
      <Navbar />

      {/* Hero: fade up from bottom on load */}
      <Hero />

      <section aria-label="Royal Gem at a glance" className="relative z-10 mx-auto -mt-7 max-w-6xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-[#ebe6ef] bg-white shadow-[0_16px_44px_rgba(47,25,61,0.10)] sm:grid-cols-3">
          {[
            { value: "Since 2005", label: "A growing legacy of learning" },
            { value: "Ikorodu + Abuja", label: "Two school communities" },
            { value: "BECE accredited", label: "Abuja examination centre, 2025" },
          ].map((item, index) => (
            <div key={item.value} className={`px-5 py-6 text-center sm:px-7 ${index < 2 ? "border-b border-[#ebe6ef] sm:border-b-0 sm:border-r" : ""}`}>
              <p className="font-jost text-xl font-bold text-[#702b70] sm:text-2xl">{item.value}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits: fade up with slight delay */}
      <div className="mt-16 md:mt-24" data-aos="fade-up" data-aos-delay="100">
        <Benefit />
      </div>

      {/* About Us: slide in from the left */}
      <div data-aos="fade-right" data-aos-delay="150">
        <AboutUs image={shapeimage} />
      </div>

      {/* Popular Category: zoom in from center */}
      <div id="academics" data-aos="zoom-in" data-aos-delay="100" className="scroll-mt-24">
        <PopularCategory />
      </div>

      <div data-aos="fade-up">
        <Facilities />
      </div>

      {/* Video Player: fade in from bottom */}
      <div data-aos="fade-up" data-aos-delay="100">
        <VideoPlayer thumbnailImage={videobg} />
      </div>

      {/* Our Teachers: slide in from the right */}
      <div data-aos="fade-left" data-aos-delay="100">
        <OurTeachers />
      </div>

      {/* Testimonials: flip up */}
      <div data-aos="flip-up" data-aos-delay="100">
        <Testimonials />
      </div>

      {/* Blog: fade up */}
      <div data-aos="fade-up" data-aos-delay="100">
        <Blog />
      </div>

      <section className="px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-[2rem] bg-[#702b70] px-6 py-10 text-white sm:px-10 md:flex-row md:items-center md:px-14 md:py-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f7a5f2]">Admissions are open</p>
            <h2 className="mt-3 font-jost text-3xl font-bold leading-tight sm:text-4xl">A confident future starts with the right foundation.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">Explore learning pathways at our Ikorodu and Abuja campuses and speak with our admissions team.</p>
          </div>
          <Link to="/admissions#apply" className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-[#702b70] transition hover:bg-[#f7a5f2] hover:text-[#24152d]">
            Start an enquiry
          </Link>
        </div>
      </section>

      {/* Footer: subtle fade in */}
      <div data-aos="fade-in" data-aos-delay="50">
        <Footer />
      </div>
    </div>
    </>
  )
}

export default Home