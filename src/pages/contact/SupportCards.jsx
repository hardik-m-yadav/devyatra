import { motion } from "framer-motion";
import {
  Landmark,
  Route,
  CalendarDays,
  Map,
  Handshake,
  PenTool,
} from "lucide-react";


const supportItems = [

  {
    icon: Landmark,
    title: "Temple Information",
    description:
      "Discover temple history, architecture, rituals, timings and spiritual significance.",
  },

  {
    icon: Route,
    title: "Pilgrimage Planning",
    description:
      "Get guidance for sacred journeys, routes, destinations and travel planning.",
  },

  {
    icon: CalendarDays,
    title: "Festival Guidance",
    description:
      "Explore India's festivals, traditions, celebrations and cultural stories.",
  },

  {
    icon: Map,
    title: "Travel Assistance",
    description:
      "Find helpful information about locations, seasons and visitor guidance.",
  },

  {
    icon: Handshake,
    title: "Partnership",
    description:
      "Collaborate with DevYatra to preserve India's spiritual heritage.",
  },

  {
    icon: PenTool,
    title: "Contribute Content",
    description:
      "Share temple stories, heritage knowledge and cultural experiences.",
  },

];



const SupportCards = () => {


return (

<section className="
bg-[#050816]
py-20

sm:py-24
">


<div className="
mx-auto
max-w-7xl
px-5

sm:px-6
lg:px-8
">



<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.7
}}

className="
mx-auto
max-w-3xl
text-center
"

>


<p className="
text-sm
uppercase
tracking-[4px]
text-amber-300
">

Our Services

</p>



<h2 className="
mt-5
text-3xl
font-bold
text-white

sm:text-4xl
md:text-5xl
">


How Can

<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

We Help You?

</span>


</h2>



<p className="
mt-5
text-gray-400
">

From discovering ancient temples
to planning sacred journeys,
DevYatra is here to support every step.

</p>



</motion.div>






<div className="
mt-14
grid
grid-cols-1
gap-6

sm:grid-cols-2

lg:grid-cols-3
">


{
supportItems.map((item,index)=>{

const Icon=item.icon;


return (

<motion.div

key={item.title}

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.5,
delay:index*.1
}}

whileHover={{
y:-8
}}

className="
group
rounded-3xl
border
border-white/10
bg-white/5
p-7
backdrop-blur-xl
transition
hover:border-amber-400/40
"


>


<div className="
flex
h-14
w-14
items-center
justify-center
rounded-2xl
bg-gradient-to-br
from-amber-400
to-orange-500
transition
group-hover:scale-110
">


<Icon

size={28}

className="text-black"

/>


</div>



<h3 className="
mt-6
text-xl
font-semibold
text-white
">

{item.title}

</h3>



<p className="
mt-3
text-sm
leading-7
text-gray-400
">

{item.description}

</p>



<button

className="
mt-6
text-sm
font-semibold
text-amber-300
transition
hover:text-orange-400
"

>

Learn More →

</button>


</motion.div>

)


})

}


</div>


</div>


</section>

)

}


export default SupportCards;