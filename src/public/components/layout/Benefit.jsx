
import FeatureCard from '../ui/FeatureCard';
import SectionHeader from '../ui/SectionHeader';
const features = [
  {
    number: "01",
    title: "Qualified Teachers",
    description: "Our experienced and certified teachers are passionate about nurturing every Gem to excel academically, develop exemplary character, embrace personal responsibility, and acquire practical leadership skills that prepare them for lifelong success and meaningful global impact.",
    bgColor: "bg-[#f7eef8]",
    textColor: "text-[#702b70]"
  },
  {
    number: "02",
    title: "Quality Education",
    description: "High-quality, well-structured education aligned with global best practices.",
    bgColor: "bg-[#f7eef8]",
    textColor: "text-[#f056f0]"
  },
  {
    number: "03",
    title: "Moral Values",
    description: "We instill strong moral principles, discipline, and respect, helping students grow into responsible and well-rounded individuals.",
    bgColor: "bg-[#eff0ff]",
    textColor: "text-[#525fe1]"
  },
  {
    number: "04",
    title: "Modern Classrooms",
    description: "Our classrooms are equipped with modern learning tools and a conducive environment that enhances effective teaching and learning.",
    bgColor: "bg-[#eff0ff]",
    textColor: "text-[#525fe1]"
  }
];

const Benefit = () => {
  return (
    <section className="w-full bg-[#f8f6fa] px-5 py-16 sm:px-8 md:px-10 md:py-20">
        <div>
            <SectionHeader 
                title="Why Choose Us?"
                description="Discover the unique benefits of our school and why we are the right choice for your child's education."
            />
        </div>
        <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {features.map((item, index) => (
        <FeatureCard key={index} {...item} />
        ))}
  </div>

        </div>
    </section>
  )
}

export default Benefit