import { FaChalkboardTeacher, FaFlask, FaMusic, FaBook, FaLaptop } from 'react-icons/fa'

const facilities = [
  {
    icon: <FaChalkboardTeacher />,
    title: "Modern Classrooms",
    description: "Spacious, well-ventilated classrooms equipped with smart boards and learning aids to create an ideal learning environment.",
    color: "bg-[#f7eef8] text-[#702b70]",
    border: "border-[#ebe6ef]",
  },
  {
    icon: <FaFlask />,
    title: "Learning Resource Room",
    description: (
      <>
        <p className="font-dm-sans text-gray-400 text-sm leading-relaxed">
          A well equipped Montessori & STREAM Learning Resource Room that contain equipment and concrete learning materials that create opportunities for learners to use knowledge, connect disciplines and produce evidence of learning.
        </p>
        <ul className="mt-3 list-disc pl-5 space-y-1 font-dm-sans text-gray-400 text-sm leading-relaxed">
          <li>Hands-on learning</li>
          <li>Integrated learning: A single project can involve all six STREAM disciplines.</li>
          <li>Inquiry-based learning: Learners ask questions, investigate, test ideas and draw conclusions.</li>
          <li>Collaborative learning</li>
          <li>Creativity and innovation</li>
          <li>Real-life problem-solving</li>
          <li>Inclusive learning</li>
          <li>Assessment through performance</li>
        </ul>
      </>
    ),
    color: "bg-[#eff0ff] text-[#525fe1]",
    border: "border-[#e3e5ff]",
  },
  {
    icon: <FaLaptop />,
    title: "ICT / Computer Lab",
    description: "A modern computer lab providing students with hands-on digital skills, coding practice, and internet-based learning.",
    color: "bg-[#f7eef8] text-[#f056f0]",
    border: "border-[#ebe6ef]",
  },
  {
    icon: <FaBook />,
    title: "Library",
    description: "A well-stocked library filled with textbooks, storybooks, and reference materials to nurture a love for reading.",
    color: "bg-[#eff0ff] text-[#525fe1]",
    border: "border-[#e3e5ff]",
  },
  {
    icon: <FaMusic />,
    title: "Music & Arts Room",
    description: "A dedicated space for creative expression through music, visual arts, and cultural performances.",
    color: "bg-[#f7eef8] text-[#702b70]",
    border: "border-[#ebe6ef]",
  },
]

const FacilityCard = ({ icon, title, description, color, border }) => (
  <div className={`bg-white rounded-2xl border ${border} shadow-sm hover:shadow-lg
                   transition-all duration-300 p-6 flex flex-col gap-4 w-full group
                   hover:-translate-y-1`}>
    {/* Icon */}
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${color}
                     group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>

    {/* Title */}
    <h3 className="font-jost font-bold text-gray-900 text-lg">{title}</h3>

    {/* Animated divider */}
    <div className="w-10 h-0.5 bg-[#f056f0] group-hover:w-full transition-all duration-500" />

    {/* Description */}
    <div className="font-dm-sans text-gray-400 text-sm leading-relaxed">{description}</div>
  </div>
)

const Facilities = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:px-10 md:py-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-0.5 bg-[#f056f0]" />
              <span className="font-dm-sans text-[#f056f0] font-semibold text-sm uppercase tracking-widest">
                Our Facilities
              </span>
            </div>
            <h2 className="font-jost font-bold text-3xl md:text-4xl text-gray-900">
              A World-Class Environment <br className="hidden md:block" />
              <span className="text-[#f056f0]">Built for Learning</span>
            </h2>
          </div>
          <p className="font-dm-sans text-gray-500 text-base max-w-sm leading-relaxed">
            We provide modern, safe, and stimulating facilities designed to support every aspect of a child's growth and education.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((item, index) => (
            <FacilityCard key={index} {...item} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Facilities