import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const destinations = [
  {
    title: "Varanasi",
    subtitle: "The Eternal City",
    description:
      "Experience ancient ghats, sacred rituals and the spiritual heartbeat of Bharat.",
    image: "https://images.unsplash.com/photo-1561359313-0639aad49ca6",
  },

  {
    title: "Kedarnath",
    subtitle: "Himalayan Divine Yatra",
    description:
      "A sacred journey surrounded by the majestic Himalayas and devotion.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
  },

  {
    title: "Ayodhya",
    subtitle: "Land Of Lord Ram",
    description:
      "Discover the birthplace of traditions, stories and ancient heritage.",
    image:
      "https://plus.unsplash.com/premium_photo-1697730370661-51bf72769ff6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGF5b2RoeWF8ZW58MHx8MHx8fDA%3D",
  },

  {
    title: "Rameshwaram",
    subtitle: "Sacred Coastal Temple",
    description: "Explore one of India's most revered pilgrimage destinations.",
    image:
      "https://images.unsplash.com/photo-1701665836329-57c6a17a2daf?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFtZXNod2FyYW18ZW58MHx8MHx8fDA%3D",
  },

  {
    title: "Dwarka",
    subtitle: "City Of Krishna",
    description: "Walk through the legendary kingdom of Lord Krishna.",
    image:
      "https://images.unsplash.com/photo-1673183191406-5987fda2fa24?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZHdhcmthfGVufDB8fDB8fHww",
  },

  {
    title: "Somnath",
    subtitle: "The Eternal Jyotirlinga",
    description: "Visit the timeless temple standing beside the Arabian Sea.",
    image:
      "https://images.unsplash.com/photo-1735192683815-d8918aad53dc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c29tbmF0aHxlbnwwfHwwfHx8MA%3D%3D",
  },
];

const Destinations = () => {
  return (
    <section
      className="
relative

py-24

bg-[#071A33]

overflow-hidden

"
    >
      {/* Background Glow */}

      <div
        className="
absolute

top-20

right-0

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

max-w-7xl

mx-auto

px-6

"
      >
        {/* Heading */}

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

mb-16

"
        >
          <p
            className="
uppercase

tracking-[5px]

text-sm

text-[#D4AF37]

mb-5

"
          >
            Explore
          </p>

          <h2
            className="
font-serif

font-bold

text-3xl

md:text-6xl

text-[#FFF8E7]

"
          >
            Sacred Destinations
            <span
              className="
text-[#D4AF37]
"
            >
              Of Bharat
            </span>
          </h2>

          <p
            className="
mt-6

max-w-2xl

mx-auto

text-[#B8C7DD]

text-lg

"
          >
            Discover ancient temples, holy cities and spiritual places that
            carry thousands of years of history.
          </p>
        </motion.div>

        {/* Cards */}

        <div
          className="
grid

grid-cols-1

md:grid-cols-2

lg:grid-cols-3

gap-8

"
        >
          {destinations.map((place, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,

                y: 60,
              }}
              whileInView={{
                opacity: 1,

                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                y: -12,
              }}
              className="
group

relative

rounded-3xl

overflow-hidden

h-[430px]

border

border-[#D4AF37]/30

shadow-xl

"
            >
              {/* Image */}

              <img
                src={place.image}
                alt={place.title}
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

              {/* Overlay */}

              <div
                className="
absolute

inset-0

bg-gradient-to-t

from-[#050B18]

via-[#050B18]/40

to-transparent

"
              />

              {/* Content */}

              <div
                className="
absolute

bottom-0

p-7

text-white

"
              >
                <div
                  className="
flex

items-center

gap-2

text-[#F5D98B]

text-sm

mb-3

"
                >
                  <MapPin size={16} />
                  Sacred Place
                </div>

                <h3
                  className="
text-3xl

font-serif

font-bold

"
                >
                  {place.title}
                </h3>

                <h4
                  className="
mt-2

text-[#D4AF37]

font-medium

"
                >
                  {place.subtitle}
                </h4>

                <p
                  className="
mt-3

text-sm

text-[#D8E2F0]

leading-relaxed

"
                >
                  {place.description}
                </p>
              </div>

              {/* Hover Border */}

              <div
                className="
absolute

inset-0

border-2

border-[#D4AF37]

rounded-3xl

opacity-0

group-hover:opacity-100

transition

"
              />
            </motion.div>
          ))}
        </div>

        {/* Button */}

        <div
          className="
mt-14

flex

justify-center

"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            className="
flex

items-center

gap-3

px-8

py-4

rounded-full

bg-gradient-to-r

from-[#D4AF37]

to-[#B8860B]

text-[#071A33]

font-semibold

"
          >

            <Link to="Destinations">
             View All Destinations
            </Link>
           
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;
