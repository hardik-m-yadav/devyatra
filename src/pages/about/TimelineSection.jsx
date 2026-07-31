import { motion } from "framer-motion";
import {
  Landmark,
  ScrollText,
  Sparkles,
  Rocket,
} from "lucide-react";


const timeline = [
  {
    year: "Ancient Era",
    title: "India's Sacred Foundations",
    description:
      "For thousands of years, temples have been the heart of India's spiritual, cultural, and architectural heritage.",
    icon: Landmark,
  },
  {
    year: "Preservation",
    title: "Protecting Timeless Traditions",
    description:
      "Generations have preserved sacred knowledge, rituals, festivals, and stories connected with India's heritage.",
    icon: ScrollText,
  },
  {
    year: "Digital Age",
    title: "Heritage Meets Technology",
    description:
      "DevYatra brings ancient wisdom into the modern world through a beautifully designed digital platform.",
    icon: Sparkles,
  },
  {
    year: "Future",
    title: "A Connected Spiritual Journey",
    description:
      "Our vision is to make India's sacred destinations accessible to everyone across the globe.",
    icon: Rocket,
  },
];


const TimelineSection = () => {


return (

<section className="
relative
overflow-hidden
bg-[#08111f]
py-24
">


{/* Glow */}

<div className="
absolute
left-0
top-1/2
h-96
w-96
rounded-full
bg-amber-500/10
blur-[150px]
"/>



<div className="
relative
mx-auto
max-w-6xl
px-6
lg:px-8
">


{/* Heading */}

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
"


>


<span className="
rounded-full
border
border-amber-500/30
bg-amber-500/10
px-5
py-2
text-sm
text-amber-300
">

Our Journey

</span>


<h2 className="
mt-6
text-4xl
md:text-5xl
font-bold
text-white
">

From Ancient Roots To

<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

Digital Horizons

</span>

</h2>


<p className="
mx-auto
mt-6
max-w-3xl
text-lg
text-gray-400
">

A journey connecting India's timeless spiritual heritage
with modern technology.

</p>


</motion.div>





{/* Timeline */}

<div className="
relative
mt-20
">


{/* Center Line */}

<div className="
absolute
left-5
top-0
h-full
w-[2px]
bg-gradient-to-b
from-amber-400
via-orange-500
to-transparent

md:left-1/2
md:-translate-x-1/2
"/>




<div className="
space-y-14
">


{
timeline.map((item,index)=>(


<motion.div

key={item.year}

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
duration:.7,
delay:index*.15
}}

className={`
relative
flex
md:items-center

${
index%2===0
?
"md:flex-row"
:
"md:flex-row-reverse"
}

`}

>



{/* Icon */}

<div className="
absolute
left-0
flex
h-10
w-10
items-center
justify-center
rounded-full
bg-gradient-to-br
from-amber-400
to-orange-500
text-black
shadow-lg

md:left-1/2
md:-translate-x-1/2
">


<item.icon size={20}/>


</div>




{/* Content */}

<div className="
ml-16
w-full

md:ml-0
md:w-5/12
">


<div className="
rounded-3xl
border
border-white/10
bg-white/5
p-8
backdrop-blur-xl
transition
hover:border-amber-400/40
">


<p className="
text-sm
font-semibold
text-amber-300
">

{item.year}

</p>


<h3 className="
mt-3
text-2xl
font-bold
text-white
">

{item.title}

</h3>


<p className="
mt-4
leading-7
text-gray-400
">

{item.description}

</p>


</div>


</div>



</motion.div>


))

}


</div>


</div>


</div>


</section>

)

}


export default TimelineSection;