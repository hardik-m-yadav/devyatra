import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Compass,
  Mountain,
} from "lucide-react";

const quickCities = [
  "Ayodhya",
  "Varanasi",
  "Kedarnath",
  "Rameshwaram",
  "Dwarka",
];

const stats = [
  {
    number: "500+",
    label: "Sacred Destinations",
  },
  {
    number: "28",
    label: "Indian States",
  },
  {
    number: "1000+",
    label: "Temples",
  },
  {
    number: "200+",
    label: "UNESCO & Heritage",
  },
];

const floatingIcons = [
  {
    icon: Compass,
    top: "18%",
    left: "10%",
  },
  {
    icon: Mountain,
    top: "28%",
    right: "12%",
  },
  {
    icon: MapPin,
    bottom: "34%",
    left: "14%",
  },
];

export default function DestinationsHero() {
  return (
    <section className="relative overflow-hidden bg-[#061326] min-h-screen flex items-center">

      {/* Background Image */}

      <img
        src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2000&auto=format&fit=crop"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />

      {/* Gradient */}

      <div className="absolute inset-0 bg-gradient-to-b from-[#061326]/40 via-[#061326]/80 to-[#061326]" />

      {/* Gold Glow */}

      <div className="absolute -top-40 right-0 w-[550px] h-[550px] rounded-full bg-[#D4AF37]/20 blur-[150px]" />

      {/* Blue Glow */}

      <div className="absolute bottom-[-150px] left-[-120px] w-[450px] h-[450px] rounded-full bg-blue-500/20 blur-[150px]" />

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px,transparent 1px),linear-gradient(90deg,#ffffff 1px,transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      {/* Floating Icons */}

      {floatingIcons.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={index}
            animate={{
              y: [0, -18, 0],
              rotate: [0, 8, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5 + index,
            }}
            className="absolute hidden lg:flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/10"
            style={{
              top: item.top,
              bottom: item.bottom,
              left: item.left,
              right: item.right,
            }}
          >
            <Icon className="text-[#D4AF37]" size={26} />
          </motion.div>
        );
      })}

      {/* Main Container */}

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 py-34">

{/* HERO CONTENT */}

<motion.div

  initial={{
    opacity:0,
    y:50
  }}

  animate={{
    opacity:1,
    y:0
  }}

  transition={{
    duration:0.8,
    ease:"easeOut"
  }}

  className="
  max-w-5xl
  mx-auto
  text-center
  "

>


{/* Badge */}

<motion.div

  initial={{
    opacity:0,
    scale:0.8
  }}

  animate={{
    opacity:1,
    scale:1
  }}

  transition={{
    delay:0.3,
    duration:0.5
  }}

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
  "

>

<Sparkles size={16}/>

Discover India's Spiritual Heritage

</motion.div>





{/* Heading */}

<h1

className="
mt-8
text-5xl
sm:text-6xl
md:text-7xl
lg:text-8xl
font-serif
font-bold
leading-tight
text-white
"

>

Explore

<span

className="
block
mt-2
text-transparent
bg-gradient-to-r
from-[#F8E7A1]
via-[#D4AF37]
to-[#9A6B00]
bg-clip-text
"

>

Sacred Bharat

</span>


</h1>





{/* Description */}

<p

className="
mt-7
max-w-3xl
mx-auto
text-base
sm:text-lg
md:text-xl
leading-relaxed
text-white/70
"

>

Journey through India's ancient temples,
hidden heritage sites, sacred cities and
timeless traditions.

Discover the stories that shaped Bharat's
spiritual landscape.

</p>





{/* Buttons */}

<div

className="
mt-10
flex
flex-col
sm:flex-row
justify-center
items-center
gap-4
"

>


<motion.button

whileHover={{
scale:1.05,
y:-3
}}

whileTap={{
scale:0.95
}}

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
shadow-xl
"

>

Explore Destinations


<ArrowRight

size={18}

className="
group-hover:translate-x-1
transition
"

/>


</motion.button>





<motion.button

whileHover={{
scale:1.05
}}

whileTap={{
scale:0.95
}}

className="
flex
items-center
gap-3
px-8
py-4
rounded-full
border
border-white/20
bg-white/10
backdrop-blur-xl
text-white
font-semibold
"

>

<MapPin size={18}/>

Find Places

</motion.button>


</div>


</motion.div>




{/* SEARCH BOX */}

<motion.div

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:0.6,
duration:0.7
}}

className="
mt-14
max-w-4xl
mx-auto
"

>


<div

className="
relative
flex
flex-col
sm:flex-row
items-center
gap-3
p-2
rounded-3xl
sm:rounded-full
bg-white/10
border
border-white/10
backdrop-blur-2xl
shadow-2xl
"

>


{/* Search Icon */}

<div

className="
hidden
sm:flex
items-center
justify-center
w-12
h-12
rounded-full
bg-[#D4AF37]/20
text-[#D4AF37]
"

>

<Search size={22}/>

</div>




{/* Input */}

<input

type="text"

placeholder="
Search temples, cities, states or heritage sites...
"

className="
w-full
bg-transparent
px-5
py-4
text-white
placeholder:text-white/40
outline-none
text-sm
sm:text-base
"

/>





{/* Search Button */}

<button

className="
w-full
sm:w-auto
px-8
py-4
rounded-full
bg-gradient-to-r
from-[#D4AF37]
to-[#9A6B00]
text-[#061326]
font-bold
hover:scale-105
transition
"

>

Search

</button>


</div>



</motion.div>






{/* QUICK DESTINATIONS */}

<motion.div

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:0.8,
duration:0.6
}}

className="
mt-8
flex
flex-wrap
justify-center
gap-3
"

>


{quickCities.map((city,index)=>(


<motion.button

key={city}

whileHover={{
scale:1.08,
y:-3
}}

whileTap={{
scale:0.95
}}

transition={{
type:"spring",
stiffness:300
}}

className="
group
flex
items-center
gap-2
px-5
py-2.5
rounded-full
bg-white/10
border
border-white/10
backdrop-blur-xl
text-white/80
text-sm
hover:border-[#D4AF37]/50
hover:text-[#D4AF37]
transition
"

>

<MapPin

size={15}

className="
text-[#D4AF37]
"

/>

{city}


</motion.button>


))}


</motion.div>




{/* STATS SECTION */}

<motion.div

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:0.8,
delay:0.2
}}

className="
mt-20
grid
grid-cols-2
lg:grid-cols-4
gap-4
sm:gap-6
max-w-5xl
mx-auto
"

>


{stats.map((item,index)=>(


<motion.div

key={item.label}

whileHover={{
y:-8,
scale:1.03
}}

transition={{
type:"spring",
stiffness:250
}}

className="
relative
overflow-hidden
rounded-3xl
p-5
sm:p-7
bg-white/10
border
border-white/10
backdrop-blur-xl
group
"

>


{/* Hover Glow */}

<div

className="
absolute
inset-0
bg-gradient-to-br
from-[#D4AF37]/20
to-transparent
opacity-0
group-hover:opacity-100
transition
"

/>



<div className="relative z-10">


<h3

className="
text-3xl
sm:text-4xl
font-bold
text-[#D4AF37]
"

>

{item.number}

</h3>



<p

className="
mt-2
text-xs
sm:text-sm
text-white/70
"

>

{item.label}

</p>


</div>


</motion.div>


))}


</motion.div>







{/* SCROLL INDICATOR */}


<motion.div

animate={{

y:[0,12,0]

}}

transition={{

repeat:Infinity,
duration:2

}}

className="
mt-16
flex
flex-col
items-center
gap-3
text-white/50
"

>


<span className="text-xs tracking-widest uppercase">

Scroll To Explore

</span>



<div

className="
w-10
h-10
rounded-full
border
border-[#D4AF37]/40
flex
items-center
justify-center
"

>

<ChevronDown

size={20}

className="
text-[#D4AF37]
"

/>


</div>


</motion.div>





</div>

</section>

);

}


    