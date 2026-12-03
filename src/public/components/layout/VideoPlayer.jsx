import { useEffect, useState } from "react";
import { FaPlay, FaTimes } from "react-icons/fa";

const VideoPlayer = ({
  thumbnailImage,
  videoUrl = "https://www.youtube.com/embed/9MJFRr7mY-Y?si=0b4KGkWaPqipi63I",
  alt = "Royal Gem Schools video",
  showPlayButton = true,
}) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (!isVideoOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsVideoOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVideoOpen]);

  return (
    <>
      <section className="bg-white px-5 py-14 sm:px-8 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#702b70]">Life at Royal Gem</p>
            <h2 className="mt-2 font-jost text-3xl font-bold tracking-tight text-[#24152d] sm:text-4xl">A closer look at learning in action</h2>
          </div>
          <button
            type="button"
            aria-label="Play the Royal Gem Schools video"
            onClick={() => setIsVideoOpen(true)}
            className="group relative block w-full overflow-hidden rounded-[1.75rem] border border-[#ebe6ef] bg-[#24152d] text-left shadow-[0_20px_56px_rgba(47,25,61,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#525fe1]"
          >
            <img
              src={thumbnailImage}
              alt={alt}
              loading="lazy"
              className="aspect-[16/8] max-h-[560px] min-h-[260px] w-full object-cover transition duration-500 group-hover:scale-[1.02] sm:min-h-[360px]"
            />
            <span className="absolute inset-0 bg-[#24152d]/20 transition group-hover:bg-[#24152d]/40" />
            {showPlayButton && (
              <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f056f0] text-white shadow-xl transition duration-300 group-hover:scale-110 group-hover:bg-[#702b70] sm:h-20 sm:w-20">
                <FaPlay className="ml-1 text-xl" aria-hidden="true" />
              </span>
            )}
            <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-[#24152d]/65 px-4 py-2 text-xs font-semibold text-white backdrop-blur sm:bottom-6 sm:left-6">
              Discover our school community
            </span>
          </button>
        </div>
      </section>

      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Royal Gem Schools video"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#150e1c]/95 p-4 sm:p-8"
          onClick={() => setIsVideoOpen(false)}
        >
          <button
            type="button"
            aria-label="Close video"
            onClick={() => setIsVideoOpen(false)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-8 sm:top-8"
          >
            <FaTimes />
          </button>
          <div className="aspect-video w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <iframe
              src={videoUrl}
              className="h-full w-full rounded-xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Royal Gem Schools video"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default VideoPlayer;
