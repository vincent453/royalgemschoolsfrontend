const ImageTextSection = ({
  image,
  imageAlt = "section image",
  title,
  titleColor = "text-[#f056f0]",
  paragraphs = [],
  imageLeft = true,
  children,
}) => {
  const imageBlock = (
    <div className="w-full lg:w-[48%]">
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        className="aspect-[4/3] w-full rounded-[1.75rem] border border-[#ebe6ef] object-cover shadow-[0_20px_48px_rgba(47,25,61,0.12)]"
      />
    </div>
  )

  const textBlock = (
    <div className="w-full lg:w-[52%] flex flex-col gap-4">
      <h2 className={`font-jost text-3xl font-bold tracking-tight sm:text-4xl text-center lg:text-left ${titleColor}`}>
        {title}
      </h2>
      {paragraphs.map((text, i) => (
        <p key={i} className="text-sm leading-7 text-slate-600 sm:text-base">
          {text}
        </p>
      ))}
      {/* For any extra content like buttons, lists, etc. */}
      {children}
    </div>
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 py-12 sm:gap-12 sm:py-16 lg:flex-row">
      {imageLeft ? imageBlock : textBlock}
      {imageLeft ? textBlock : imageBlock}
    </div>
  )
}

export default ImageTextSection