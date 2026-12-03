import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import schoolPhoto from "../../../assets/img/homebg.png";
import classroomPhoto from "../../../assets/img/students.jpeg";

const Hero = () => (
  <section className="relative isolate overflow-hidden bg-[#24152d]">
    <div
      className="absolute inset-0 -z-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${schoolPhoto})` }}
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24152d]/95 via-[#24152d]/82 to-[#24152d]/35" />
    <div aria-hidden="true" className="absolute -right-36 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full border border-white/10" />

    <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:min-h-[680px] md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
      <div className="max-w-2xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
          <FiMapPin className="text-[#f7a5f2]" aria-hidden="true" />
          Ikorodu, Lagos <span className="text-white/40">/</span> Abuja, FCT
        </div>
        <h1 className="font-jost text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
          Nurturing curious minds.
          <span className="mt-2 block text-[#f7a5f2]">Preparing future leaders.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
          Royal Gem Schools offers Early Years, Primary and Secondary education grounded in academic excellence, strong values, creativity and practical skills.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/admissions#apply"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#f056f0] px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#702b70]"
          >
            Explore admissions <FiArrowRight aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
          >
            Book a school visit
          </Link>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
          <Link to="/admissions#prospectus" className="underline decoration-white/40 underline-offset-4 transition hover:text-white">
            View admissions information
          </Link>
          <a href="https://wa.me/2347037199498" target="_blank" rel="noreferrer" className="underline decoration-white/40 underline-offset-4 transition hover:text-white">
            Chat with admissions
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
        <div className="absolute -inset-4 rounded-[2rem] border border-white/20 sm:-inset-5" />
        <img
          src={classroomPhoto}
          alt="Royal Gem learners taking part in a classroom activity"
          fetchPriority="high"
          className="relative aspect-[1.2/1] w-full rounded-[1.6rem] border border-white/20 object-cover object-center shadow-2xl"
        />
        <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/70 bg-white p-4 shadow-xl sm:left-auto sm:right-6 sm:w-[310px] sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#702b70]">A legacy of learning</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <p className="font-jost text-2xl font-bold text-[#24152d]">Established 2005</p>
            <span className="rounded-full bg-[#f7eef8] px-3 py-1 text-xs font-semibold text-[#702b70]">Ikorodu + Abuja</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
