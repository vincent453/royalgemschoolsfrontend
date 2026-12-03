import { useState, useEffect, useMemo, useCallback } from "react"
import { FiImage } from "react-icons/fi"

import Navbar from "../components/layout/Navbar"
import BlogCard from "../components/ui/BlogCard"
import Footer from "../components/layout/Foooter"
import SEO from "../components/layout/SEO"

const API = import.meta.env.VITE_API_URL || "https://royalgemschoolsbackend.vercel.app"

const CATEGORY_COLORS = ["text-[#702b70]", "text-[#525fe1]", "text-[#f056f0]"]

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

const getCategoryColor = (category, categories) => {
  const index = categories.indexOf(category)
  return CATEGORY_COLORS[index % CATEGORY_COLORS.length]
}

const getToken = () => localStorage.getItem("token")

const getUserRole = () => {
  const token = getToken()

  if (!token) return null

  try {
    const decoded = JSON.parse(atob(token.split(".")[1]))
    return decoded?.role || null
  } catch (error) {
    console.error("Invalid token:", error)
    return null
  }
}

const canManagePosts = () => {
  const role = getUserRole()
  return role === "admin" || role === "teacher"
}

const getAuthHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
})

const requestBlogPosts = async () => {
  const response = await fetch(`${API}/api/blog`)
  if (!response.ok) {
    throw new Error("Failed to fetch blog posts")
  }
  const data = await response.json()
  return Array.isArray(data) ? data : data.posts || []
}

// ─────────────────────────────────────────────
// Blog Page
// ─────────────────────────────────────────────

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const manageAccess = canManagePosts()

  // ─────────────────────────────────────────────
  // Fetch Posts
  // ─────────────────────────────────────────────

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true)
      setError("")

      setPosts(await requestBlogPosts())
    } catch (error) {
      console.error(error)
      setError("Could not load blog posts. Please try again.")
    } finally {
      setLoading(false)
    }
  }, [])

  // ─────────────────────────────────────────────
  // Delete Post
  // ─────────────────────────────────────────────

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API}/api/blog/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      })

      if (!response.ok) {
        throw new Error("Failed to delete post")
      }

      setPosts((prevPosts) =>
        prevPosts.filter((post) => post._id !== id)
      )
    } catch (error) {
      console.error(error)
      alert("Failed to delete post.")
    }
  }

  // ─────────────────────────────────────────────
  // Initial Fetch
  // ─────────────────────────────────────────────

  useEffect(() => {
    let active = true
    requestBlogPosts()
      .then((data) => { if (active) setPosts(data) })
      .catch((error) => {
        if (active) {
          console.error(error)
          setError("Could not load blog posts. Please try again.")
        }
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  // ─────────────────────────────────────────────
  // Categories
  // ─────────────────────────────────────────────

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(posts.map((post) => post.category)),
    ]

    return ["All", ...uniqueCategories]
  }, [posts])

  // ─────────────────────────────────────────────
  // Filtered Posts
  // ─────────────────────────────────────────────

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") {
      return posts
    }

    return posts.filter(
      (post) => post.category === activeCategory
    )
  }, [posts, activeCategory])

  // ─────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-[#f8f6fa]">
      <SEO
  title="School News & Events | Royal Gem School"
  description="Stay updated with school news, announcements, achievements, and upcoming events."
  keywords="school news, school events, education updates"
  url="https://www.royalgemschools.com/blog"
/>
      <Navbar />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#702b70] px-5 py-14 text-white sm:px-8 sm:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10" />
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f7a5f2]">Royal Gem community</p>
          <h1 className="mt-4 font-jost text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">News &amp; events</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Stories, updates, achievements and ideas from the Royal Gem Schools community.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-7 sm:px-8 md:px-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200
                ${
                  activeCategory === category
                    ? "border-[#702b70] bg-[#702b70] text-white"
                    : "border-[#ebe6ef] bg-white text-slate-600 hover:border-[#f056f0] hover:text-[#702b70]"
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Posts */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 md:px-10">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-32 text-gray-400">
            <svg
              className="w-6 h-6 animate-spin text-[#f056f0]"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />

              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              />
            </svg>

            <span className="font-dm-sans text-sm">
              Loading posts...
            </span>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 py-24">
            <p className="text-red-500 font-dm-sans">
              {error}
            </p>

            <button
              onClick={fetchPosts}
              className="text-sm text-[#f056f0] underline font-dm-sans cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <FiImage className="mx-auto mb-4 text-5xl opacity-30" />

            <p className="font-dm-sans">
              No posts found in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {filteredPosts.map((post) => (
              <BlogCard
                key={post._id}
                image={post.image}
                date={post.date}
                category={post.category}
                categoryColor={getCategoryColor(
                  post.category,
                  categories
                )}
                title={post.title}
                content={post.content}
                href={`/blog/${post.slug || post._id}`}
                onDelete={
                  manageAccess
                    ? () => handleDelete(post._id)
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  )
}

export default Blog