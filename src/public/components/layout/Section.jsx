import aboutImage from "../../../assets/img/aboutimg.jpeg";

const Section = ({
  title = "About Royal Gem",
  description = "Home / About",
  img = aboutImage,
}) => (
  <section className="relative isolate flex min-h-[350px] items-center overflow-hidden bg-[#24152d] sm:min-h-[410px]">
    <div
      className="absolute inset-0 -z-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${img})` }}
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24152d]/90 via-[#24152d]/72 to-[#24152d]/30" />
    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f7a5f2]">
        {description.replace("/", " / ")}
      </p>
      <h1 className="mt-4 max-w-3xl font-jost text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
        {title}
      </h1>
      <div className="mt-6 h-1 w-16 rounded-full bg-[#f056f0]" />
    </div>
  </section>
);

export default Section;
