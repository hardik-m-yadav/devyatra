import { motion } from "framer-motion";

import {
  Search,
  Sparkles,
  SlidersHorizontal,
  CalendarDays,
  ArrowRight,
  Compass,
} from "lucide-react";

import { useState } from "react";

import { festivals } from "../../data/festivals";

import { useNavigate } from "react-router-dom";

const categories = [
  "All",
  "Festival Of Lights",
  "Spiritual Festival",
  "Harvest Festival",
  "Devotional Festival",
  "Cultural Festival",
];

const months = [
  "All Months",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function FestivalExplorer() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");

  const [selectedMonth, setSelectedMonth] = useState("All Months");

  const filteredFestivals = festivals.filter((festival) => {
    const text = `${festival.title}
${festival.category}
${festival.description}
${festival.month}`.toLowerCase();

    const searchMatch = text.includes(search.toLowerCase());

    const categoryMatch =
      selectedCategory === "All"
        ? true
        : festival.category
            .toLowerCase()
            .includes(selectedCategory.toLowerCase());

    const monthMatch =
      selectedMonth === "All Months"
        ? true
        : festival.month.toLowerCase().includes(selectedMonth.toLowerCase());

    return searchMatch && categoryMatch && monthMatch;
  });

  const createSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  return (
    <section
      className="
relative
overflow-hidden
py-24
bg-[#061326]
"
    >
      {/* BACKGROUND GLOW */}

      <div
        className="
absolute
top-10
right-[-150px]
w-[450px]
h-[450px]
rounded-full
bg-[#D4AF37]/20
blur-[140px]
"
      />

      <div
        className="
absolute
bottom-0
left-[-150px]
w-[350px]
h-[350px]
rounded-full
bg-orange-500/20
blur-[130px]
"
      />

      <div
        className="
relative
z-10
max-w-7xl
mx-auto
px-5
sm:px-8
"
      >
        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="
text-center
max-w-3xl
mx-auto
"
        >
          <div
            className="
inline-flex
items-center
gap-2
px-5
py-2
rounded-full
bg-white/10
border
border-[#D4AF37]/30
text-[#D4AF37]
"
          >
            <Sparkles size={16} />
            Celebrate Sacred Traditions
          </div>

          <h1
            className="
mt-7
text-4xl
sm:text-5xl
md:text-6xl
font-serif
font-bold
text-white
"
          >
            Explore
            <span
              className="
block
text-transparent
bg-gradient-to-r
from-[#F8E7A1]
via-[#D4AF37]
to-[#9A6B00]
bg-clip-text
"
            >
              Indian Festivals
            </span>
          </h1>

          <p
            className="
mt-5
text-white/70
text-lg
"
          >
            Discover India's festivals, traditions, rituals and cultural
            celebrations.
          </p>
        </motion.div>

        {/* FILTER PANEL */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="
mt-14
rounded-3xl
p-5
sm:p-8
bg-white/10
border
border-white/10
backdrop-blur-2xl
"
        >
          <div
            className="
flex
flex-col
lg:flex-row
gap-4
"
          >
            {/* SEARCH */}

            <div
              className="
flex
items-center
gap-3
flex-1
px-5
rounded-2xl
bg-black/20
border
border-white/10
"
            >
              <Search
                className="
text-[#D4AF37]
"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="
Search festival...
"
                className="
w-full
py-4
bg-transparent
outline-none
text-white
placeholder:text-white/40
"
              />
            </div>

            {/* MONTH */}

            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="
px-5
py-4
rounded-2xl
bg-black/20
border
border-white/10
text-white
outline-none
"
            >
              {months.map((month) => (
                <option
                  key={month}
                  className="
bg-[#061326]
"
                >
                  {month}
                </option>
              ))}
            </select>
          </div>

          {/* CATEGORY */}

          <div
            className="
mt-8
"
          >
            <div
              className="
flex
items-center
gap-2
text-white
mb-4
"
            >
              <SlidersHorizontal
                size={18}
                className="
text-[#D4AF37]
"
              />
              Festival Categories
            </div>

            <div
              className="
flex
flex-wrap
gap-3
"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`
px-5
py-2.5
rounded-full
border
transition

${
  selectedCategory === cat
    ? "bg-[#D4AF37] text-[#061326]"
    : "bg-white/10 text-white border-white/10"
}

`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RESULTS */}

        <div
          className="
mt-16
"
        >
          <div
            className="
flex
justify-between
items-center
mb-8
"
          >
            <h2
              className="
text-3xl
sm:text-4xl
font-serif
font-bold
text-white
"
            >
              Sacred Festivals
            </h2>

            <div
              className="
text-[#D4AF37]
"
            >
              {filteredFestivals.length} Festivals
            </div>
          </div>

          {filteredFestivals.length === 0 && (
            <div
              className="
rounded-3xl
p-10
bg-white/10
text-center
text-white
"
            >
              <Compass
                className="
mx-auto
text-[#D4AF37]
"
              />

              <h3
                className="
mt-4
text-2xl
font-serif
"
              >
                No Festival Found
              </h3>
            </div>
          )}

          <div
            className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-7
"
          >
            {filteredFestivals.map((festival, index) => (
              <motion.div
                key={festival.id}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                }}
                onClick={() =>
                  navigate(
                    `/festivals/${festival.slug || createSlug(festival.title)}`,
                  )
                }
                className="
group
cursor-pointer
overflow-hidden
rounded-3xl
bg-white/10
border
border-white/10
hover:border-[#D4AF37]/40
transition
"
              >
                <div
                  className="
relative
h-60
overflow-hidden
"
                >
                  <img
                    src={festival.image}
                    alt={festival.title}
                    className="
w-full
h-full
object-cover
group-hover:scale-110
transition
duration-700
"
                  />

                  <div
                    className="
absolute
inset-0
bg-gradient-to-t
from-[#061326]
to-transparent
"
                  />
                </div>

                <div
                  className="
p-6
"
                >
                  <div
                    className="
flex
items-center
gap-2
text-[#D4AF37]
text-sm
"
                  >
                    <CalendarDays size={15} />

                    {festival.month}
                  </div>

                  <h3
                    className="
mt-3
text-2xl
font-serif
font-bold
text-white
"
                  >
                    {festival.title}
                  </h3>

                  <p
                    className="
mt-3
text-white/60
text-sm
line-clamp-3
"
                  >
                    {festival.description}
                  </p>

                  <div
                    className="
mt-5
flex
justify-between
items-center
"
                  >
                    <span
                      className="
text-xs
px-3
py-1
rounded-full
bg-[#D4AF37]/10
text-[#D4AF37]
"
                    >
                      {festival.category}
                    </span>

                    <ArrowRight
                      size={18}
                      className="
text-[#D4AF37]
group-hover:translate-x-2
transition
"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
