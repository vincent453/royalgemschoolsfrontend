const ContactForm = ({
  mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7!2d3.35!3d6.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzYnMDAuMCJOIDPCsDIxJzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1234567890",
  onSubmit,
}) => {
  const inputClass = "w-full rounded-xl border border-[#e7e1eb] bg-[#fbf9fc] px-4 py-3.5 text-sm text-[#30243a] placeholder:text-slate-400 transition focus:border-[#525fe1] focus:bg-white focus:outline-none"

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.(e)
  }

  return (
    <section className="bg-[#f8f6fa] px-5 py-14 sm:px-8 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:gap-8">

          {/* Left — Form */}
          <div className="rounded-2xl border border-[#ebe6ef] bg-white p-5 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#702b70]">We are here to help</p>
            <h2 className="mt-2 font-jost text-2xl font-bold text-[#24152d] sm:text-3xl">Send us a message</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Ask about admissions, programmes, or visiting one of our campuses.</p>
            <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">

              {/* Name + Email */}
              <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
                
                <div className="flex flex-col gap-2 w-full">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-slate-700">
                    Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    className={inputClass}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2 w-full">
                  <label htmlFor="contact-email" className="text-sm font-semibold text-slate-700">
                    Your Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    className={inputClass}
                    required
                  />
                </div>

              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-subject" className="text-sm font-semibold text-slate-700">
                  Your Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  className={inputClass}
                  required
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-slate-700">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#f056f0] px-7 py-3.5 font-jost text-sm font-bold text-white transition-colors hover:bg-[#702b70] sm:w-auto"
                >
                  Send Message
                </button>
              </div>

            </form>
          </div>

          {/* Right — Map */}
          <div className="min-h-[360px] overflow-hidden rounded-2xl border border-[#ebe6ef] bg-white shadow-sm sm:min-h-[480px]">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ minHeight: "480px", border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Royal Gem Schools Location"
              />
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactForm

