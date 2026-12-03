import { Link } from "react-router-dom";
import home from "../../../assets/img/homebg.png";

const Hero = () => (
  <section
    className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-cover bg-center md:min-h-[680px]"
    style={{ backgroundImage: `url(${home})` }}
  >
    <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

    <div className="relative mx-auto w-full max-w-7xl px-5 py-20 text-center sm:px-8 md:px-10 lg:text-left">
      <div className="mx-auto max-w-3xl lg:mx-0">
        <h1 className="font-jost text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-[4rem]">
          <span className="text-[#f056f0]">Royal Gem Mathematical School</span>
          <span className="mt-2 block">Nurturing to flourish</span>
        </h1>
        <p className="mt-6 font-dm-sans text-lg text-gray-200">
          Your description or subtitle goes here.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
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
