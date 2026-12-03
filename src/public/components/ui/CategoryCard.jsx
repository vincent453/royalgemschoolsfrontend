const CategoryCard = ({ icon, label }) => {
  return (
    <div className="flex w-full items-center gap-2 rounded-full border border-[#ebe6ef] bg-white px-3 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d9c6e0] hover:shadow-md sm:gap-3 sm:px-5 sm:py-3">
      <img
        src={icon}
        alt=""
        className="w-7 h-7 sm:w-10 sm:h-10 object-contain shrink-0"
      />
      <span className="font-jost text-xs font-semibold leading-tight text-[#24152d] sm:text-sm">
        {label}
      </span>
    </div>
  );
};

export default CategoryCard;