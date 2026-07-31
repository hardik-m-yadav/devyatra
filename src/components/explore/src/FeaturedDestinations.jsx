import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MapPin } from "lucide-react";
import { spiritualDestinations } from "../../../data/destinations";


const FeaturedDestinations = () => {


return (

<section

className="
relative
py-24
bg-[#061326]
overflow-hidden
"

>


{/* BLUE GLOW */}


<motion.div

animate={{

opacity:[0.2,0.45,0.2],
scale:[1,1.2,1]

}}

transition={{

duration:8,
repeat:Infinity

}}

className="
absolute
top-20
right-[-150px]
w-[450px]
h-[450px]
rounded-full
bg-blue-500/20
blur-[120px]
"

/>




{/* GOLD GLOW */}


<motion.div

animate={{

opacity:[0.2,0.5,0.2]

}}

transition={{

duration:10,
repeat:Infinity

}}

className="
absolute
bottom-0
left-[-120px]
w-[400px]
h-[400px]
rounded-full
bg-[#D4AF37]/20
blur-[120px]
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
backdrop-blur-xl
text-sm
"

>

<Sparkles size={16}/>

Sacred Journeys Of Bharat

</div>





<h2

className="
mt-6
text-4xl
md:text-6xl
font-serif
font-bold
text-white
"

>


Featured Spiritual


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

Destinations

</span>


</h2>





<p

className="
mt-5
text-white/70
text-lg
leading-relaxed
"

>

Follow ancient paths, sacred routes and divine journeys
that connect India's spiritual heritage.

</p>



</motion.div>








{/* DESTINATION CARDS */}



<div

className="
mt-16
grid
grid-cols-1
md:grid-cols-2
gap-8
"

>


{

spiritualDestinations.slice(0,8).map((item,index)=>(


<motion.div

key={item.id}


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
delay:index*.1

}}


whileHover={{

y:-10

}}



className="
group
relative
h-[420px]
rounded-[2rem]
overflow-hidden
border
border-white/10
cursor-pointer
"

>


{/* IMAGE */}


<img

src={item.image}

alt={item.title}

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
via-[#061326]/60
to-transparent
"

/>





{/* CONTENT */}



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
text-[#D4AF37]
text-sm
"

>

<MapPin size={15}/>

{item.category}

</div>





<h3

className="
mt-3
text-3xl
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
max-w-md
"

>

{item.description}

</p>





<div

className="
mt-4
text-sm
text-[#F8E7A1]
"

>

{item.places}

</div>







<motion.button

whileHover={{

x:8

}}

className="
mt-6
flex
items-center
gap-2
text-[#D4AF37]
font-semibold
"

>

Begin Journey

<ArrowRight size={16}/>

</motion.button>



</div>






{/* HOVER BORDER */}



<div

className="
absolute
inset-0
rounded-[2rem]
border
border-transparent
group-hover:border-[#D4AF37]/50
transition
duration-500
"

/>





</motion.div>


))

}


</div>






</div>



</section>


)

}


export default FeaturedDestinations;