const SectionHeader = ({
  title,
  description,
  align = "center",
  titleColor = "text-[#24152d]",
  descColor = "text-slate-600",
}) => {
  const alignClass = align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";

  return (
    <div className={`${alignClass} mx-auto max-w-4xl`}>
      <h2 className={`font-jost text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-3xl text-sm leading-7 sm:text-base md:text-lg ${descColor}
                      ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeader