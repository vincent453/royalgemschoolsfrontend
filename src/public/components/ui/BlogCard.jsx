import { FiArrowUpRight } from 'react-icons/fi'
import { FiX } from 'react-icons/fi'
import { Link } from "react-router-dom";
import logo from "../../../assets/img/logo.png";

const BlogCard = ({
  image,
  date,
  category,
  categoryColor = "text-[#525fe1]",
  title,
  content,
  href = "#",
  onDelete,
}) => {
  return (
    <article className="group flex h-full w-full max-w-[390px] flex-col overflow-hidden rounded-2xl border border-[#ebe6ef] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(47,25,61,0.12)]">

      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f7eef8]">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <img src={logo} alt="" className="h-20 w-20 object-contain opacity-40" />
          </div>
        )}
        {onDelete && (
          <button
            onClick={onDelete}
            aria-label="Remove post"
            className="absolute top-2 right-2 bg-white/90 hover:bg-red-50 border border-red-200 text-red-500 rounded-full w-8 h-8 flex items-center justify-center transition-colors z-10 cursor-pointer"
          >
            <FiX className="text-sm" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">

        {/* Date + Category */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          {category && <span className={`font-bold uppercase tracking-[0.12em] ${categoryColor}`}>{category}</span>}
          {category && date && <span aria-hidden="true" className="text-slate-300">•</span>}
          {date && <span>{date}</span>}
        </div>

        {/* Title */}
        <h3 className="font-jost text-xl font-bold leading-snug text-[#24152d] line-clamp-2">
          {title}
        </h3>
        {content && <p className="text-sm leading-6 text-slate-600 line-clamp-3">
          {content}
        </p>}

        {/* Read More Button */}
        <Link
          to={href || '/blog'}
          className="mt-auto inline-flex w-fit items-center gap-2 pt-2 text-sm font-bold text-[#702b70] transition-colors hover:text-[#f056f0]"
        >
          Read More
          <FiArrowUpRight className="text-base" />
        </Link>

      </div>
    </article>
  )
}

export default BlogCard