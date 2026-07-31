import { motion } from "framer-motion";
import {
  ShieldCheck,
  Landmark,
  CalendarDays,
  Route,
  BookOpen,
  MapPinned,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Information",
    description:
      "Accurate temple details, timings, rituals, and visitor guidelines sourced from trusted references.",
  },
  {
    icon: Landmark,
    title: "Rich Heritage",
    description:
      "Discover the history, architecture, legends, and spiritual significance behind every temple.",
  },
  {
    icon: CalendarDays,
    title: "Festival Calendar",
    description:
      "Stay updated with important festivals, celebrations, and special temple events across India.",
  },
  {
    icon: Route,
    title: "Pilgrimage Planning",
    description:
      "Plan complete spiritual journeys with recommended routes, travel tips, and nearby attractions.",
  },
  {
    icon: BookOpen,
    title: "Spiritual Knowledge",
    description:
      "Learn about rituals, traditions, scriptures, and cultural practices connected to sacred places.",
  },
  {
    icon: MapPinned,
    title: "Explore by Region",
    description:
      "Browse temples by state, city, deity, or pilgrimage circuit with an intuitive experience.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const card = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

const WhyDevYatra = () => {
  return (
    <section className="relative overflow-hidden py-24 bg-[#08111f]">

      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-amber-500/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm text-amber-300">
            Why DevYatra
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Why Thousands Will Choose
            <span className="block bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
              DevYatra
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Everything you need for discovering India's spiritual heritage,
            planning pilgrimages, and exploring timeless traditions—all in one
            beautiful platform.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {features.map((item) => (
            <motion.div
              key={item.title}
              variants={card}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
              }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-black transition group-hover:rotate-6">
                <item.icon size={30} />
              </div>

              <h3 className="mb-4 text-2xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="leading-7 text-gray-400">
                {item.description}
              </p>

              <div className="mt-8 h-[2px] w-0 bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyDevYatra;