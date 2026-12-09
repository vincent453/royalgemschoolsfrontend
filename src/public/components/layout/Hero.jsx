import { Link } from "react-router-dom";
import home from "../../../assets/img/homebg.png";

const Hero = () => (
  <section
    className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-cover bg-center md:min-h-[680px]"
    style={{ backgroundImage: `url(${home})` }}
  >
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#160f18]/90 via-[#160f18]/70 to-[#160f18]/35" />

    <div className="relative mx-auto w-full max-w-7xl px-5 py-20 text-center sm:px-8 md:px-10 lg:text-left">
      <div className="mx-auto max-w-3xl lg:mx-0">
        <p className="mb-4 font-jost text-lg font-black uppercase text-[#f7a5f2] sm:text-xl">
          Royal Gem Mathematical Schools
        </p>
        <h1 className="mx-auto max-w-3xl font-jost text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl lg:mx-0 lg:text-7xl">
          Nurturing Confident, Excellent and Future-Ready Learners
        </h1>
        <p className="mx-auto mt-5 max-w-2xl font-dm-sans text-lg font-bold leading-relaxed text-white/90 sm:text-xl lg:mx-0">
          Early Years, Primary and Secondary Education in Ikorodu and Abuja, built on academic excellence, strong moral values, creativity and practical skills.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 min-[560px]:flex-row lg:justify-start">
          <Link
            to="/admissions"
            className="inline-flex min-h-12 items-center justify-center bg-[#f056f0] px-8 py-3 font-jost font-semibold text-white transition-colors duration-300 hover:bg-[#525fe1]"
          >
            Get Started
          </Link>
          <Link
            to="/about"
            className="inline-flex min-h-12 items-center justify-center border border-white px-8 py-3 font-jost font-semibold text-white transition-colors duration-300 hover:border-[#f056f0] hover:text-[#f056f0]"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
