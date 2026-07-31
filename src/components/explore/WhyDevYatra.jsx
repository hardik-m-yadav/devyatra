import { motion } from "framer-motion";
import {
  Sparkles,
  Map,
  BookOpen,
  CalendarDays,
  Compass,
} from "lucide-react";


const WhyDevYatra = () => {


const features = [

{
icon:<Map />,
title:"Explore Every Corner",
text:"Discover India's sacred destinations, cities and hidden heritage places."
},

{
icon:<BookOpen />,
title:"Authentic Stories",
text:"Learn the history, culture and spiritual significance behind every place."
},

{
icon:<CalendarDays />,
title:"Festival Knowledge",
text:"Understand India's festivals, traditions and celebrations throughout the year."
},

{
icon:<Compass />,
title:"Smart Journey Planning",
text:"Create meaningful spiritual journeys based on your interests and time."
}

];



return (

<section

className="
relative
py-28
bg-[#061326]
overflow-hidden
"

>


{/* Glow */}

<div

className="
absolute
top-20
left-[-150px]
w-[400px]
h-[400px]
bg-[#D4AF37]/20
rounded-full
blur-[120px]
"

/>


<div

className="
absolute
bottom-0
right-[-150px]
w-[350px]
h-[350px]
bg-blue-500/20
rounded-full
blur-[120px]
"

/>





<div

className="
relative
z-10
max-w-7xl
mx-auto
px-5
"

>


{/* HEADER */}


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

<Sparkles size={16}/>

Why DevYatra

</div>




<h2

className="
mt-6
text-4xl
sm:text-5xl
md:text-6xl
font-serif
font-bold
text-white
"

>


More Than A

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

Travel Platform

</span>


</h2>



<p

className="
mt-5
text-white/70
text-base
sm:text-lg
"

>

A digital gateway connecting people with
India's timeless spiritual and cultural heritage.

</p>


</motion.div>







{/* FEATURES */}



<div

className="
mt-16
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-6
"

>


{

features.map((item,index)=>(


<motion.div

key={item.title}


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
delay:index*.15
}}


whileHover={{
y:-10
}}


className="
group
relative
p-7
rounded-3xl
bg-white/5
border
border-white/10
backdrop-blur-xl
text-white
overflow-hidden
"

>


<div

className="
absolute
inset-0
bg-gradient-to-br
from-[#D4AF37]/10
to-transparent
opacity-0
group-hover:opacity-100
transition
"

/>



<div

className="
relative
z-10
"

>


<div

className="
w-14
h-14
rounded-2xl
flex
items-center
justify-center
bg-[#D4AF37]/20
text-[#D4AF37]
"

>

{item.icon}

</div>




<h3

className="
mt-6
text-xl
font-serif
font-bold
"

>

{item.title}

</h3>




<p

className="
mt-3
text-white/70
text-sm
leading-relaxed
"

>

{item.text}

</p>


</div>



</motion.div>


))


}



</div>





</div>



</section>

)

}


export default WhyDevYatra;