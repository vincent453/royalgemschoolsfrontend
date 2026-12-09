import { useEffect, useRef, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Footer from '../components/layout/Foooter'
import Navbar from '../components/layout/Navbar'
import bg from '../../assets/img/musicclass.jpeg'
import SEO from '../components/layout/SEO'

const API = import.meta.env.VITE_API_URL || 'https://royalgemschoolsbackend.vercel.app'

const formatAdmissionDate = (value) => {
  if (!value) return 'To be announced'
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}

const Sparkle = ({ size = 16, color = '#f056f0', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
    <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
  </svg>
)

const Star = ({ style = {} }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={style}>
    <path
      d="M11 1l2.3 7.1H21l-6.2 4.5 2.4 7.1L11 15.2 4.8 19.7l2.4-7.1L1 8.1h7.7z"
      fill="#f056f0" stroke="#f056f0" strokeWidth="1" strokeLinejoin="round"
    />
  </svg>
)

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-0.5">
    <circle cx="9" cy="9" r="9" fill="#f056f0" opacity="0.12" />
    <path d="M5 9l3 3 5-5" stroke="#f056f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const steps = [
  { num: '01', title: 'Submit Application', desc: "Complete our online or paper application form with your child's personal details, previous school records, and parent/guardian information.", icon: '📋' },
  { num: '02', title: 'Document Review', desc: 'Our admissions team reviews all submitted documents including birth certificates, last school report cards, and immunisation records.', icon: '🔍' },
  { num: '03', title: 'Entrance Assessment', desc: 'Shortlisted candidates sit a brief aptitude and literacy assessment to help us place students in the most suitable class level.', icon: '✏️' },
  { num: '04', title: 'Interview & Visit', desc: 'Parents and prospective students are invited for a guided school tour and a brief interview with our head of admissions.', icon: '🤝' },
  { num: '05', title: 'Offer Letter', desc: 'Successful candidates receive an official offer letter. A spot is secured upon payment of the acceptance fee within 14 days.', icon: '📨' },
  { num: '06', title: 'Enrolment & Resumption', desc: "Complete school fees payment, collect your child's uniform and textbook list, and prepare for the new term.", icon: '🎒' },
]

const requirements = [
  { label: 'Completed Application Form', note: 'Available at the school office or below' },
  { label: 'Birth Certificate (original + photocopy)', note: '' },
  { label: "Last two terms' school reports", note: 'Certified by previous school' },
  { label: 'Passport photographs (4 copies)', note: 'White background, recent' },
  { label: 'Immunisation / Health record card', note: '' },
  { label: 'Parent/Guardian valid ID', note: 'National ID, Passport or Driver\'s Licence' },
  { label: 'Proof of address', note: 'Utility bill not older than 3 months' },
  { label: 'Acceptance & Registration Fees', note: 'Non-refundable, see fee schedule' },
]

const faqs = [
  { q: 'When is the admissions window open?', a: 'We accept applications twice a year — before the first term (September) and before the third term (April). However, mid-year transfers are considered on a case-by-case basis subject to available spaces.' },
  { q: 'Is the entrance assessment compulsory?', a: 'Yes. All applicants from JSS 1 upward sit a short assessment. For Primary School entrants, a brief readiness evaluation is conducted with the child in a friendly, low-pressure setting.' },
  { q: 'Are there scholarships or bursaries available?', a: 'Royal Gem offers a merit-based scholarship for exceptional candidates entering JSS 1 and SSS 1. Bursary support is also available for families facing genuine financial hardship. Please enquire at the admissions office.' },
  { q: 'Can my child join mid-term?', a: "Mid-term entries are assessed individually. We aim to minimise disruption to your child's learning, so placements depend on class capacity and the outcome of the entrance assessment." },
  { q: 'How long does the admissions process take?', a: 'From submission of a complete application to receiving an offer letter typically takes 2–3 weeks during peak periods. Incomplete applications may cause delays.' },
]

export default function Admissions() {
  const faqRefs = useRef([])
  const [openFaq, setOpenFaq] = useState(null)
  const [admissionSettings, setAdmissionSettings] = useState(null)
  useEffect(() => {
    AOS.init({ duration: 800, easing: 'ease-in-out', once: true, offset: 80 })
    faqRefs.current.forEach(r => { if (r) r.style.maxHeight = '0px' })
  }, [])

  useEffect(() => {
    let active = true
    fetch(`${API}/api/settings/school/admissions`)
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load admission dates')
        return response.json()
      })
      .then((data) => { if (active) setAdmissionSettings(data) })
      .catch(() => { if (active) setAdmissionSettings({}) })
    return () => { active = false }
  }, [])

  const toggleFaq = (i) => {
    const el = faqRefs.current[i]
    const isOpen = openFaq === i
    faqRefs.current.forEach(r => { if (r) r.style.maxHeight = '0px' })
    if (!isOpen && el) el.style.maxHeight = el.scrollHeight + 'px'
    setOpenFaq(isOpen ? null : i)
  }

  return (
    <>
      <SEO
        title="Admissions | Royal Gem Schools in Ikorodu and Abuja"
        description="Apply to Royal Gem Schools for Early Years, Primary or Secondary education in Ikorodu and Abuja. Review requirements and contact admissions."
        keywords="school admission, royal gem admission, school registration"
        url="https://www.royalgemschools.com/admissions"
      />

      {/* ── Navbar ── */}
      <Navbar />

      {/* ── Hero ── */}
      <div
        className="relative isolate flex min-h-[560px] flex-col items-center justify-center overflow-hidden px-5 py-20 text-center sm:px-8 md:py-24"
        style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div aria-hidden="true" className="absolute inset-0 z-0 bg-gradient-to-r from-[#24152d]/95 via-[#24152d]/82 to-[#24152d]/55" />
        <div className="relative z-10 w-full max-w-3xl mx-auto">
          {/* Decorative sparkles */}
          <Sparkle size={20} color="#f056f0" style={{ position: 'absolute', top: 40, left: '8%' }} />
          <Sparkle size={12} color="#f056f0" style={{ position: 'absolute', top: 100, left: '15%' }} />
          <Sparkle size={24} color="#525fe1" style={{ position: 'absolute', top: 60, right: '10%' }} />
          <Sparkle size={14} color="#f056f0" style={{ position: 'absolute', bottom: 80, right: '18%' }} />
          <Star style={{ position: 'absolute', bottom: 60, left: '12%' }} />

          {/* Badge */}
          <div data-aos="fade-down" data-aos-duration="600">
            <span className="inline-flex items-center gap-2 bg-[#f056f0]/10 border border-[#f056f0]/20 rounded-full px-4 py-1.5 text-[13px] font-semibold text-[#f056f0] mb-6">
              <svg width="14" height="14" fill="#f056f0" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" />
              </svg>
              {admissionSettings?.session
                ? `${admissionSettings.session} Admissions — Enquiries Open`
                : 'Admissions — Enquiries Open'}
            </span>
          </div>

          {/* Heading */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h1 className="mb-5 font-jost text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Begin Your Child's<br />
              <span className="text-[#f056f0]">Extraordinary Journey</span>
            </h1>
          </div>

          {/* Subtext */}
          <div data-aos="fade-up" data-aos-delay="200">
            <p className="mx-auto mb-9 max-w-2xl text-base font-semibold leading-relaxed text-white drop-shadow sm:text-lg">
              Royal Gem Schools offers Early Years, Primary and Secondary education in Ikorodu and Abuja, with academic excellence, strong values, creativity and practical skills at its foundation.
            </p>
          </div>

          {/* Buttons */}
          <div data-aos="fade-up" data-aos-delay="300">
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap justify-center">
              <a href="#apply" className="rounded-full border-2 border-[#f056f0] bg-[#f056f0] px-8 py-3 text-center text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#702b70]">
                Apply Now
              </a>
              <a href="#process" className="rounded-full border-2 border-white/50 bg-transparent px-8 py-3 text-center text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10">
                See Admission Process
              </a>
            </div>
          </div>

          {/* Stats */}
          <div data-aos="fade-up" data-aos-delay="400">
            <div className="flex flex-wrap justify-center gap-5 sm:gap-10 mt-14 pt-10 border-t border-[#f056f0]/20 w-full">
              {[
                { num: '2005', label: 'Ikorodu Founded' },
                { num: '2021', label: 'Abuja Established' },
                { num: '2025', label: 'Exam Centre Accredited' },
                { num: '2026', label: 'Ikorodu Secondary Planned' },
              ].map((s, i) => (
                <div className="text-center min-w-[80px]" key={s.label} data-aos="zoom-in" data-aos-delay={450 + i * 80}>
                  <span className="block font-jost text-2xl font-bold text-[#f7a5f2] sm:text-3xl">{s.num}</span>
                  <span className="block text-xs text-gray-400 mt-0.5">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Why Choose Us ── */}
      <section className="px-[5%] py-16 md:py-20">
        <div data-aos="fade-up">
          <span className="block text-center text-xs font-semibold text-[#f056f0] uppercase tracking-widest mb-3">Why Royal Gem?</span>
          <h2 className="mb-3 text-center font-jost text-3xl font-bold leading-tight tracking-tight text-[#24152d] sm:text-4xl">
            A School That <span className="text-[#f056f0]">Truly Cares</span>
          </h2>
          <p className="text-center text-[#777] text-sm max-w-xl mx-auto leading-relaxed mb-14">
            We go beyond textbooks — building character, confidence, and critical thinking in every child.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { num: '01', icon: '🏅', title: 'Qualified Teachers', desc: "Certified educators dedicated to your child's academic and personal growth." },
            { num: '02', icon: '📚', title: 'Quality Education', desc: 'Up-to-date curriculum aligned with national and international standards.' },
            { num: '03', icon: '🌿', title: 'Moral Values', desc: 'We instil discipline, respect and integrity alongside academic achievement.' },
            { num: '04', icon: '🖥️', title: 'Modern Classrooms', desc: 'Smart boards, science labs and digital tools for 21st-century learning.' },
          ].map((c, i) => (
            <div
              key={c.num}
              className="relative rounded-2xl border border-[#ebe6ef] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#d9c6e0] hover:shadow-[0_16px_38px_rgba(47,25,61,0.08)]"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <span className="absolute right-5 top-4 select-none font-jost text-5xl font-bold leading-none text-[#702b70]/[0.08]">{c.num}</span>
              <span className="text-3xl mb-4 block">{c.icon}</span>
              <div className="mb-2 font-jost text-lg font-bold text-[#24152d]">{c.title}</div>
              <div className="text-sm text-[#777] leading-relaxed">{c.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Admissions Process ── */}
      <section className="overflow-x-clip bg-[#f8f6fa] px-5 py-16 sm:px-8 md:px-10 md:py-20" id="process">
        <div data-aos="fade-up">
          <span className="block text-center text-xs font-semibold text-[#f056f0] uppercase tracking-widest mb-3">Step by Step</span>
          <h2 className="mb-3 text-center font-jost text-3xl font-bold leading-tight tracking-tight text-[#24152d] sm:text-4xl">
            Our <span className="text-[#f056f0]">Admissions Process</span>
          </h2>
          <p className="text-center text-[#777] text-sm max-w-xl mx-auto leading-relaxed mb-14">
            We've made our admissions journey simple and transparent. Here's exactly what to expect.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <div
              key={s.num}
              className="relative rounded-2xl border border-[#ebe6ef] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#d9c6e0] hover:shadow-[0_16px_38px_rgba(47,25,61,0.08)]"
              data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'}
              data-aos-delay={i * 80}
            >
              <span className="absolute right-5 top-4 select-none font-jost text-5xl font-bold leading-none text-[#702b70]/[0.08]">{s.num}</span>
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <div className="mb-2 font-jost text-lg font-bold text-[#24152d]">{s.title}</div>
              <div className="text-sm text-[#777] leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Important Dates banner ── */}
      <div id="prospectus" className="py-12 sm:py-16 bg-white overflow-hidden scroll-mt-24">
        <div
          className="mx-5 flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#702b70] px-6 py-10 sm:mx-8 sm:px-10 sm:py-12 lg:mx-auto lg:max-w-7xl lg:flex-row lg:items-center"
          data-aos="zoom-in"
        >
          <div data-aos="fade-right" data-aos-delay="100" className="flex-1">
            <Sparkle size={14} color="#f7a5f2" style={{ marginBottom: 12 }} />
            <h2 className="mb-2 font-jost text-2xl font-extrabold text-white sm:text-3xl">
              {admissionSettings?.session ? `${admissionSettings.session} Admissions` : 'Admissions'}
            </h2>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/85">
              Mark your calendar — don't miss the application windows for each term of the new academic year.
            </p>
            <p className="mt-4 max-w-lg text-sm font-medium leading-relaxed text-white/90">
              Royal Gem Mathematical Schools continuously admits learners across various levels, provided they meet the entry requirements and demonstrate readiness to align with the school's academic and operational standards.
              <br /><br />
              Enrollment for each academic session remains open throughout the year, as we remain committed to nurturing excellence and helping every learner flourish academically and morally.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto">
            {[
              { label: 'Term 1 Opens', val: formatAdmissionDate(admissionSettings?.admissionTerm1Opens) },
              { label: 'Term 1 Closes', val: formatAdmissionDate(admissionSettings?.admissionTerm1Closes) },
              { label: 'Term 2 Opens', val: formatAdmissionDate(admissionSettings?.admissionTerm2Opens) },
              { label: 'Term 2 Closes', val: formatAdmissionDate(admissionSettings?.admissionTerm2Closes) },
              { label: 'Resumption', val: formatAdmissionDate(admissionSettings?.admissionResumptionDate) },
            ].map((d, i) => (
              <div
                key={d.label}
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-4 text-center shadow-sm backdrop-blur-sm"
                data-aos="flip-up"
                data-aos-delay={100 + i * 80}
              >
                <div className="text-[11px] font-bold uppercase text-white/75">{d.label}</div>
                <div className="mt-1 font-jost text-base font-extrabold text-white">{d.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Requirements ── */}
      <section className="px-[5%] py-16 md:py-20" id="requirements">
        <div data-aos="fade-up">
          <span className="block text-center text-xs font-semibold text-[#f056f0] uppercase tracking-widest mb-3">Checklist</span>
          <h2 className="mb-3 text-center font-jost text-3xl font-bold leading-tight tracking-tight text-[#24152d] sm:text-4xl">
            Required <span className="text-[#f056f0]">Documents</span>
          </h2>
          <p className="text-center text-[#777] text-sm max-w-xl mx-auto leading-relaxed mb-14">
            Please ensure all documents are ready before starting your application to avoid delays.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {requirements.map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-white border border-[#f0e0f0] rounded-2xl px-5 py-4 hover:border-[#f056f0] transition-colors duration-200"
              data-aos="fade-up"
              data-aos-delay={i * 70}
            >
              <CheckIcon />
              <div className="flex-1">
                <div className="font-jost text-sm font-semibold text-[#24152d]">{r.label}</div>
                {r.note && <div className="text-xs text-gray-400 mt-0.5">{r.note}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="scroll-mt-24 bg-[#f8f6fa] px-5 py-16 sm:px-8 md:px-10 md:py-20">
        <div data-aos="fade-up">
          <span className="block text-center text-xs font-semibold text-[#f056f0] uppercase tracking-widest mb-3">Got Questions?</span>
          <h2 className="mb-3 text-center font-jost text-3xl font-bold leading-tight tracking-tight text-[#24152d] sm:text-4xl">
            Frequently Asked <span className="text-[#f056f0]">Questions</span>
          </h2>
          <p className="text-center text-[#777] text-sm max-w-xl mx-auto leading-relaxed mb-14">
            Everything you need to know about joining the Royal Gem family.
          </p>
        </div>
        <div className="max-w-3xl mx-auto flex flex-col gap-3.5">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-[#ebe6ef] bg-white transition-colors duration-200 hover:border-[#f056f0]"
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <button
                id={`admissions-question-${i}`}
                type="button"
                aria-expanded={openFaq === i}
                aria-controls={`admissions-answer-${i}`}
                className="w-full bg-transparent border-none cursor-pointer flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => toggleFaq(i)}
              >
                <span className="font-jost text-base font-semibold text-[#24152d]">{f.q}</span>
                <span aria-hidden="true" className="w-7 h-7 rounded-full shrink-0 bg-[#f056f0]/10 text-[#f056f0] flex items-center justify-center text-lg leading-none transition-transform duration-300">
                  {openFaq === i ? "−" : "+"}
                </span>
              </button>
              <div
                id={`admissions-answer-${i}`}
                role="region"
                aria-labelledby={`admissions-question-${i}`}
                aria-hidden={openFaq !== i}
                className="overflow-hidden transition-all duration-[350ms] ease-in-out"
                style={{ maxHeight: 0 }}
                ref={el => faqRefs.current[i] = el}
              >
                <p className="px-6 pb-5 text-sm text-[#666] leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <div
        className="bg-[#eff0ff] px-5 py-20 text-center sm:px-8"
        id="apply"
      >
        <div data-aos="zoom-in">
          <Sparkle size={18} color="#702b70" style={{ display: 'inline-block', marginBottom: 16 }} />
          <h2 className="mb-4 font-jost text-3xl font-bold text-[#24152d] sm:text-4xl">
            Ready to Join the<br /><span className="text-[#f056f0]">Royal Gem Family?</span>
          </h2>
          <p className="text-sm text-[#777] max-w-sm mx-auto leading-relaxed mb-9">
            Take the first step towards your child's bright future.
            Our admissions team is ready to guide you through every step.
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="150">
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap justify-center">
            <a
              href="https://wa.me/2347037199498"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border-2 border-[#f056f0] bg-[#f056f0] px-8 py-3 text-center text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#702b70] hover:bg-[#702b70]"
            >
              Chat with Admissions
            </a>
            <a
              href="tel:+2349065650959"
              className="rounded-full border-2 border-[#702b70] bg-transparent px-8 py-3 text-center text-sm font-bold text-[#702b70] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              Call Admissions
            </a>
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="250"
          className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-7 justify-center items-center flex-wrap"
        >
          {[
            { icon: '📞', text: '+234 906 565 0959' },
            { icon: '✉️', text: 'school.royalgem@gmail.com' },
            { icon: '📍', text: 'Ikorodu, Lagos | Abuja, FCT' },
          ].map(c => (
            <span key={c.text} className="flex items-center gap-2 text-sm text-[#666]">
              <span>{c.icon}</span>{c.text}
            </span>
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}