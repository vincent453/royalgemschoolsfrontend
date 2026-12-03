const FeatureCard = ({
  number,
  title,
  description,
  bgColor = "bg-[#f7eef8]",
  textColor = "text-[#702b70]",
}) => {
  return (
    <div className="group flex h-full w-full flex-col gap-5 rounded-2xl border border-[#ebe6ef] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d9c6e0] hover:shadow-[0_16px_38px_rgba(47,25,61,0.08)]">
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${bgColor}`}>
          <span className={`font-jost text-lg font-bold ${textColor}`}>{number}</span>
        </div>
        <h3 className="font-jost text-lg font-bold leading-snug text-[#24152d]">{title}</h3>
      </div>
      <p className="text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
};

export default FeatureCard;