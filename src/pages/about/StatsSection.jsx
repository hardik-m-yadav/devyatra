import { motion } from "framer-motion";
import {
  Landmark,
  Map,
  CalendarDays,
  Users,
} from "lucide-react";


const stats = [
  {
    icon: Landmark,
    number: "500+",
    title: "Sacred Temples",
    description:
      "Explore ancient temples and spiritual landmarks across India.",
  },
  {
    icon: Map,
    number: "28+",
    title: "States Covered",
    description:
      "Discover cultural diversity from every region of Bharat.",
  },
  {
    icon: CalendarDays,
    number: "1000+",
    title: "Festivals",
    description:
      "Stay connected with India's vibrant celebrations.",
  },
  {
    icon: Users,
    number: "10K+",
    title: "Travelers Inspired",
    description:
      "Helping people plan meaningful spiritual journeys.",
  },
];


const StatsSection = () => {

return (

<section className="
relative
overflow-hidden
bg-[#050816]
py-24
">


{/* Glow */}

<div className="
absolute
left-1/2
top-0
h-96
w-96
-translate-x-1/2
rounded-full
bg-amber-500/10
blur-[140px]
"/>



<div className="
relative
mx-auto
max-w-7xl
px-6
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
duration:.8
}}

className="
text-center
max-w-3xl
mx-auto
"

>


<span className="
inline-block
rounded-full
border
border-amber-500/30
bg-amber-500/10
px-5
py-2
text-sm
text-amber-300
">

Our Impact

</span>



<h2 className="
mt-6
text-4xl
md:text-5xl
font-bold
text-white
">


Connecting Millions With


<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

India's Spiritual Heritage

</span>


</h2>


<p className="
mt-6
text-gray-400
text-lg
leading-8
">

DevYatra brings together temples, traditions,
festivals, and pilgrimage experiences into one
digital platform.

</p>


</motion.div>




{/* Cards */}


<div className="
mt-16
grid
gap-8
sm:grid-cols-2
lg:grid-cols-4
">


{
stats.map((item,index)=>(


<motion.div

key={item.title}

initial={{
opacity:0,
scale:.8
}}

whileInView={{
opacity:1,
scale:1
}}

viewport={{
once:true
}}

transition={{
duration:.6,
delay:index*.15
}}


whileHover={{
y:-10
}}

className="
group
rounded-3xl
border
border-white/10
bg-white/5
p-8
text-center
backdrop-blur-xl
"


>


<div className="
mx-auto
mb-6
flex
h-20
w-20
items-center
justify-center
rounded-full
bg-gradient-to-br
from-amber-400
to-orange-500
text-black
shadow-lg
shadow-amber-500/20
transition
group-hover:scale-110
">


<item.icon size={34}/>


</div>



<h3 className="
text-4xl
font-bold
text-amber-300
">


{item.number}


</h3>



<h4 className="
mt-3
text-xl
font-semibold
text-white
">

{item.title}

</h4>



<p className="
mt-3
text-sm
leading-6
text-gray-400
">

{item.description}

</p>


</motion.div>


))

}


</div>



</div>


</section>

)

}


export default StatsSection;