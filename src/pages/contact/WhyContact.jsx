import { motion } from "framer-motion";
import {
  ShieldCheck,
  BookOpen,
  Users,
  HeartHandshake,
} from "lucide-react";


const reasons = [

  {
    number:"01",
    icon:ShieldCheck,
    title:"Verified Temple Information",
    description:
    "We focus on providing meaningful and accurate information about temples, traditions and sacred places."
  },


  {
    number:"02",
    icon:BookOpen,
    title:"Preserving Heritage",
    description:
    "DevYatra helps document India's rich spiritual history, architecture and cultural stories."
  },


  {
    number:"03",
    icon:Users,
    title:"Community Support",
    description:
    "Connect with people who share interest in India's temples, festivals and traditions."
  },


  {
    number:"04",
    icon:HeartHandshake,
    title:"Dedicated Assistance",
    description:
    "Our goal is to make your spiritual exploration simple, meaningful and accessible."
  }

];



const WhyContact =()=>{


return(

<section className="
relative
overflow-hidden
bg-[#050816]
py-20

sm:py-24
">


<div className="
absolute
right-0
top-1/2
h-72
w-72
-translate-y-1/2
rounded-full
bg-amber-500/10
blur-[120px]
"/>



<div className="
relative
mx-auto
max-w-7xl
px-5

sm:px-6
lg:px-8
">



<div className="
grid
grid-cols-1
gap-12

lg:grid-cols-2
lg:items-center
">





{/* LEFT */}



<motion.div

initial={{
opacity:0,
x:-40
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
duration:.7
}}

>



<p className="
text-sm
uppercase
tracking-[4px]
text-amber-300
">

Why DevYatra

</p>



<h2 className="
mt-5
text-3xl
font-bold
leading-tight
text-white

sm:text-4xl
md:text-5xl
">


Connecting People With


<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

Bharat's Spiritual Roots

</span>


</h2>




<p className="
mt-6
max-w-xl
leading-7
text-gray-400
">

DevYatra is built to make India's
ancient heritage accessible through
technology, authentic information,
and meaningful experiences.

</p>




<div className="
mt-8
grid
grid-cols-2
gap-4
">


<div className="
rounded-2xl
border
border-white/10
bg-white/5
p-5
backdrop-blur-xl
">

<h3 className="
text-3xl
font-bold
text-amber-300
">

500+

</h3>

<p className="
mt-2
text-sm
text-gray-400
">

Sacred Places

</p>

</div>




<div className="
rounded-2xl
border
border-white/10
bg-white/5
p-5
backdrop-blur-xl
">

<h3 className="
text-3xl
font-bold
text-amber-300
">

1000+

</h3>

<p className="
mt-2
text-sm
text-gray-400
">

Heritage Stories

</p>

</div>


</div>


</motion.div>








{/* RIGHT */}



<motion.div

initial={{
opacity:0,
x:40
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
duration:.7
}}

className="
space-y-5
"

>



{
reasons.map((item,index)=>{

const Icon=item.icon;


return(

<motion.div

key={item.title}

whileHover={{
x:8
}}

className="
flex
gap-5
rounded-3xl
border
border-white/10
bg-white/5
p-5
backdrop-blur-xl
"


>


<div className="
flex
h-12
w-12
shrink-0
items-center
justify-center
rounded-xl
bg-gradient-to-br
from-amber-400
to-orange-500
">

<Icon
size={24}
className="text-black"
/>

</div>




<div>

<div className="
text-sm
font-semibold
text-amber-300
">

{item.number}

</div>


<h3 className="
mt-1
text-lg
font-semibold
text-white
">

{item.title}

</h3>


<p className="
mt-2
text-sm
leading-6
text-gray-400
">

{item.description}

</p>


</div>


</motion.div>


)

})

}


</motion.div>



</div>


</div>


</section>

)

}


export default WhyContact;