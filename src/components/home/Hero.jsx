import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Link, Links } from "react-router-dom";

const heroImages = [
  "https://images.unsplash.com/photo-1548013146-72479768bada",
  "https://images.unsplash.com/photo-1564507592333-c60657eea523",
  "https://images.unsplash.com/photo-1514222134-b57cbb8ce073",
  "https://images.unsplash.com/photo-1587474260584-136574528ed5",
];

const destinations = [
  {
    title: "Varanasi",
    description: "The eternal city of spirituality",
  },
  {
    title: "Kedarnath",
    description: "Sacred Himalayan journey",
  },
  {
    title: "Ayodhya",
    description: "Land of ancient traditions",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="
      w-screen
relative

top-[-70px]

min-h-screen

overflow-hidden


"
    >
      {/* IMAGE BACKGROUND */}

      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={heroImages[current]}
          initial={{
            opacity: 0,
            scale: 1.08,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 2,
          }}
          className="
absolute

inset-0

w-full

h-full

object-cover

"
        />
      </AnimatePresence>

      {/* OVERLAY */}

      <div
        className="
absolute

inset-0

bg-gradient-to-b

from-black/45

via-black/25

to-black/60

"
      />

      <div
        className="
absolute

inset-0

bg-gradient-to-r

from-black/40

via-transparent

to-black/20

"
      />

      {/* GOLD LIGHT */}

      <motion.div
        animate={{
          opacity: [0.15, 0.35, 0.15],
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

bg-yellow-400/20

blur-[100px]

rounded-full

"
      />

      {/* CONTENT */}

      <div
        className="
relative

z-10

min-h-screen

flex

items-center

justify-center

px-6

"
      >
        <motion.div
          initial={{
            opacity: 0,

            y: 50,
          }}
          animate={{
            opacity: 1,

            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="
max-w-5xl

text-center

text-white

"
        >
          

          

          {/* SMALL TITLE */}

          <div
            className="
flex

justify-center

items-center

gap-4

text-yellow-200

tracking-[5px]

uppercase

text-xs

mb-8

mt-20

"
          >
            <span
              className="
w-12
h-[1px]
bg-yellow-300
"
            />
            ANCIENT • DIVINE • ETERNAL
            <span
              className="
w-12
h-[1px]
bg-yellow-300
"
            />
          </div>

          {/* MAIN TITLE */}

          <h1
            className="
font-serif

text-5xl

md:text-7xl

lg:text-8xl

font-bold

leading-[1.1]

"
          >
            Journey Through
            <br />
            <span
              className="
bg-gradient-to-r

from-yellow-200

via-yellow-400

to-yellow-600

bg-clip-text

text-transparent

"
            >
              The Sacred Soul
            </span>
            <br />
            Of Bharat
          </h1>

          <p
            className="
mt-8

max-w-3xl

mx-auto

text-lg

md:text-xl

text-white/85

leading-relaxed

"
          >
            From timeless temples to sacred festivals, discover the stories,
            traditions and heritage that have shaped India for centuries.
          </p>

          {/* BUTTONS */}

          <div
            className="
mt-10

flex

justify-center

gap-5

flex-wrap

"
          >
            <motion.button
              whileHover={{
                scale: 1.06,
              }}
              className="
flex

items-center

gap-3

px-8

py-4

rounded-full

bg-gradient-to-r

from-yellow-400

to-yellow-600

text-black

font-semibold

shadow-[0_15px_40px_rgba(212,175,55,0.35)]

"
            >
              <Link to="explore">
               Begin Your Yatra
              </Link>
              <ArrowRight size={18} />
            </motion.button>

            <button
              className="
px-8

py-4

rounded-full

border

border-white/40

bg-white/10

backdrop-blur-md

hover:bg-white/20

transition


"
            >
              <Link to="/temples">
              Explore Temples
              </Link>
            </button>
          </div>
        </motion.div>
      </div>

      {/* DESTINATION CARDS */}

      <div
        className="

absolute

bottom-2

left-1/2

-translate-x-1/2

hidden

md:flex

gap-5

z-20


"
      >
        {destinations.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,

              y: 40,
            }}
            animate={{
              opacity: 1,

              y: 0,
            }}
            transition={{
              delay: 1 + index * 0.2,
            }}
            whileHover={{
              y: -8,
            }}
            className="
w-60

p-5

rounded-2xl

bg-white/15

backdrop-blur-xl

border

border-white/20

text-white

"
          >
            <div
              className="
flex

items-center

gap-2

text-yellow-300

"
            >
              <MapPin size={16} />

              {item.title}
            </div>

            <p
              className="
mt-2

text-sm

text-white/80

"
            >
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* IMAGE INDICATOR */}

      <div
        className="
absolute

bottom-5

right-8

flex

gap-2

z-20

"
      >
        {heroImages.map((_, index) => (
          <div
            key={index}
            className={`
h-1

rounded-full

transition-all

duration-500

${current === index ? "w-10 bg-yellow-300" : "w-5 bg-white/40"}

`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
