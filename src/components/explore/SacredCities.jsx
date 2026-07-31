import { motion } from "framer-motion";
import { MapPin, Star, ArrowRight, Sparkles } from "lucide-react";
import { featuredCities } from "../../data/cities";

const SacredCities = () => {
  return (
    <section
      className="
relative
py-24
bg-[#061326]
overflow-hidden
"
    >
      {/* Background Glow */}

      <motion.div
        animate={{
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
absolute
top-20
left-1/2
-translate-x-1/2
w-[500px]
h-[300px]
bg-[#D4AF37]/20
blur-[120px]
rounded-full
"
      />

      <div
        className="
relative
z-10
max-w-7xl
mx-auto
px-6
"
      >
        {/* HEADER */}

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
          transition={{
            duration: 0.8,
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
backdrop-blur-xl
text-[#D4AF37]
text-sm
mb-6
"
          >
            <Sparkles size={16} />
            Sacred Destinations
          </div>

          <h2
            className="
text-4xl
md:text-6xl
font-serif
font-bold
text-white
"
          >
            Explore India's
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
              Sacred Cities
            </span>
          </h2>

          <p
            className="
mt-6
text-white/70
text-lg
leading-relaxed
"
          >
            Walk through ancient cities where spirituality, history and
            traditions have lived for thousands of years.
          </p>
        </motion.div>

        {/* CITY GRID */}

        <div
          className="
mt-16
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
xl:grid-cols-4
gap-7
"
        >
          {featuredCities.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -12,
              }}
              className="
group
relative
h-[430px]
rounded-3xl
overflow-hidden
border
border-white/10
bg-white/5
backdrop-blur-xl
cursor-pointer
"
            >
              {/* IMAGE */}

              <img
                src={city.image}
                alt={city.name}
                className="
absolute
inset-0
w-full
h-full
object-cover
transition
duration-700
group-hover:scale-110
"
              />

              {/* OVERLAY */}

              <div
                className="
absolute
inset-0
bg-gradient-to-t
from-[#061326]
via-[#061326]/50
to-transparent
"
              />

              {/* GOLD BORDER GLOW */}

              <div
                className="
absolute
inset-0
rounded-3xl
border
border-[#D4AF37]/0
group-hover:border-[#D4AF37]/50
transition
duration-500
"
              />

              {/* CONTENT START */}

              <div
                className="
absolute
bottom-0
p-6
text-white
w-full
"
              >
                <div
                  className="
flex
items-center
justify-between
mb-3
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
                    <MapPin size={15} />

                    {city.state}
                  </div>

                  <div
                    className="
flex
items-center
gap-1
text-sm
"
                  >
                    <Star
                      size={15}
                      fill="#D4AF37"
                      className="
text-[#D4AF37]
"
                    />

                    {city.rating}
                  </div>
                </div>

                <h3
                  className="
text-3xl
font-serif
font-bold
"
                >
                  {city.name}
                </h3>

                <p
                  className="
mt-2
text-sm
text-white/70
line-clamp-2
"
                >
                  {city.description}
                </p>

                {/* DETAILS BADGES */}

                <div
                  className="
mt-4
flex
items-center
gap-3
flex-wrap
"
                >
                  <div
                    className="
px-3
py-1
rounded-full
bg-white/10
border
border-white/20
text-xs
text-white/80
"
                  >
                    🛕 {city.temples}
                  </div>

                  <div
                    className="
px-3
py-1
rounded-full
bg-[#D4AF37]/20
border
border-[#D4AF37]/30
text-xs
text-[#F8E7A1]
"
                  >
                    🎉 {city.festival}
                  </div>
                </div>

                {/* BUTTON */}

                <motion.button
                  whileHover={{
                    x: 5,
                  }}
                  className="
mt-5
flex
items-center
gap-2
text-[#D4AF37]
text-sm
font-semibold
"
                >
                  Explore City
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIEW ALL BUTTON */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.3,
          }}
          className="
mt-16
flex
justify-center
"
        >
          <button
            className="
group
flex
items-center
gap-3
px-8
py-4
rounded-full
bg-gradient-to-r
from-[#D4AF37]
to-[#9A6B00]
text-[#061326]
font-bold
shadow-lg
hover:scale-105
transition
"
          >
            View All Sacred Cities
            <ArrowRight
              size={18}
              className="
group-hover:translate-x-1
transition
"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default SacredCities;
