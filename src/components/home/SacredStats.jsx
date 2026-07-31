import { motion } from "framer-motion";
import { Landmark, Sparkles, Map, ScrollText } from "lucide-react";

const stats = [
  {
    number: "5000+",
    title: "Years Of Heritage",
    description: "Ancient traditions preserved through generations",
    icon: Landmark,
  },

  {
    number: "1000+",
    title: "Sacred Temples",
    description: "Explore India's spiritual landmarks",
    icon: Map,
  },

  {
    number: "500+",
    title: "Festivals",
    description: "Experience India's divine celebrations",
    icon: Sparkles,
  },

  {
    number: "28",
    title: "States",
    description: "Discover culture across Bharat",
    icon: ScrollText,
  },
];

const SacredStats = () => {
  return (
    <section
      className="
relative

mt-[-70px]
pt-32
pb-24

bg-[#071A33]

overflow-hidden

"
    >
      {/* Royal Blue Glow */}

      <div
        className="
absolute

top-0

left-1/2

-translate-x-1/2

w-[600px]

h-[300px]

bg-[#D4AF37]/20

blur-[120px]

rounded-full

"
      />

      <div
        className="
relative

max-w-7xl

mx-auto

px-6

"
      >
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

mb-16

"
        >
          <p
            className="
text-[#D4AF37]

tracking-[5px]

uppercase

text-sm

mb-5

"
          >
            Sacred India
          </p>

          <h2
            className="
text-3xl

md:text-6xl

font-serif

font-bold

text-[#FFF8E7]

"
          >
            A Journey Through
            <span
              className="
text-[#D4AF37]
"
            >
              Timeless Heritage
            </span>
          </h2>

          <p
            className="
mt-6

max-w-2xl

mx-auto

text-[#B8C7DD]

"
          >
            Thousands of years of devotion, culture and traditions waiting to be
            discovered.
          </p>
        </motion.div>

        <div
          className="
grid

grid-cols-1

sm:grid-cols-2

lg:grid-cols-4

gap-6

"
        >
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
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
                }}
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="
group

relative

p-8

rounded-3xl

bg-[#0D2647]

border

border-[#D4AF37]/30

shadow-[0_20px_50px_rgba(0,0,0,.35)]

overflow-hidden

"
              >
                <div
                  className="
absolute

top-0

right-0

w-32

h-32

bg-[#D4AF37]/10

blur-3xl

rounded-full

"
                />

                <div
                  className="
relative

w-14

h-14

rounded-2xl

bg-[#112F55]

flex

items-center

justify-center

text-[#D4AF37]

mb-6

group-hover:bg-[#D4AF37]

group-hover:text-[#071A33]

transition

"
                >
                  <Icon size={28} />
                </div>

                <h3
                  className="
text-4xl

font-serif

font-bold

text-[#F5D98B]

"
                >
                  {item.number}
                </h3>

                <h4
                  className="
mt-3

text-xl

font-semibold

text-[#FFF8E7]

"
                >
                  {item.title}
                </h4>

                <p
                  className="
mt-3

text-sm

text-[#B8C7DD]

leading-relaxed

"
                >
                  {item.description}
                </p>

                <div
                  className="
absolute

bottom-0

left-0

w-full

h-[2px]

bg-[#D4AF37]

scale-x-0

group-hover:scale-x-100

transition-transform

duration-500

"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SacredStats;
