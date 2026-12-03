import { FaMapMarkerAlt, FaPhone, FaGlobe } from 'react-icons/fa'

const contactCards = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Our Location",
    lines: [
      "Headquarters: 15, Royal Gem Avenue, Ayonnusi Estate, off Sagamu Road, Ikorodu, Lagos State",
      "Abuja Annex: 6, Main Street, Suncity Estate, around Galadimawa, Abuja",
    ],
    iconBg: "bg-[#f7eef8] text-[#702b70]",
  },
  {
    icon: <FaPhone />,
    title: "Telephone",
    lines: [
      { text: "+234 906 565 0959", href: "tel:+2349065650959" },
      { text: "+234 703 719 9498", href: "tel:+2347037199498" },
      { text: "+234 803 409 1055", href: "tel:+2348034091055" },
      { text: "WhatsApp: +234 703 719 9498", href: "https://wa.me/2347037199498" },
    ],
    iconBg: "bg-[#eff0ff] text-[#525fe1]",
  },
  {
    icon: <FaGlobe />,
    title: "Visit Our Website",
    lines: [{ text: "www.royalgemschools.com", href: "https://www.royalgemschools.com" }],
    iconBg: "bg-[#f7eef8] text-[#f056f0]",
  },
]

const ContactInfoCard = ({ icon, title, lines, iconBg }) => (
  <div
    className="flex h-full w-full flex-col items-start gap-5 rounded-2xl border border-[#ebe6ef] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(47,25,61,0.08)] sm:p-7"
  >
    {/* Icon */}
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${iconBg}`}
    >
      {icon}
    </div>

    {/* Title */}
    <h3 className="font-jost text-xl font-bold text-[#24152d]">
      {title}
    </h3>

    {/* Lines */}
    <div className="flex flex-col gap-2">
      {lines.map((line, i) => {
        const text = typeof line === "string" ? line : line.text;
        const href = typeof line === "string" ? undefined : line.href;
        return href ? (
          <a
            key={i}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="break-words text-sm leading-6 text-slate-600 transition-colors hover:text-[#702b70]"
          >
            {text}
          </a>
        ) : (
          <p
            key={i}
            className="text-sm leading-6 text-slate-600"
          >
            {text}
          </p>
        );
      })}
    </div>
  </div>
)

const ContactInfo = () => {
  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 px-5 pt-10 sm:px-8 md:grid-cols-3 md:px-10 md:pt-14">
      {contactCards.map((card) => (
        <ContactInfoCard key={card.title} {...card} />
      ))}
    </div>
  )
}

export default ContactInfo