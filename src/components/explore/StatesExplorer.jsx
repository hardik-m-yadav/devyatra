import { motion } from "framer-motion";
import { MapPin, Sparkles, ArrowRight } from "lucide-react";
import { indianStates } from "../../data/states";


const StatesExplorer = () => {


return (

<section

className="
relative
py-24
bg-[#061326]
overflow-hidden
"

>


{/* BACKGROUND GLOW */}


<motion.div

animate={{

scale:[1,1.2,1],
opacity:[0.2,0.4,0.2]

}}

transition={{

duration:8,
repeat:Infinity

}}

className="
absolute
left-[-150px]
top-20
w-[450px]
h-[450px]
bg-blue-500/20
blur-[120px]
rounded-full
"

/>



<motion.div

animate={{

scale:[1,1.3,1],
opacity:[0.2,0.5,0.2]

}}

transition={{

duration:10,
repeat:Infinity

}}

className="
absolute
right-[-150px]
bottom-10
w-[400px]
h-[400px]
bg-[#D4AF37]/20
blur-[120px]
rounded-full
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

Explore Bharat By States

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


Discover India's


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

Spiritual Diversity

</span>


</h2>






<p

className="
mt-5
text-white/70
text-lg
"

>

Explore every region of Bharat,
its temples, festivals and cultural treasures.

</p>



</motion.div>








{/* STATES GRID */}



<div

className="
mt-16
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-7
"

>


{

indianStates.map((state,index)=>(


<motion.div


key={state.id}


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

duration:.6,
delay:index*.1

}}


whileHover={{

y:-12

}}


className="
group
relative
h-[390px]
rounded-3xl
overflow-hidden
border
border-white/10
cursor-pointer
"

>





{/* IMAGE */}



<img

src={state.image}

alt={state.name}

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
via-[#061326]/50
to-transparent
"

/>





{/* GOLD FRAME */}



<div

className="
absolute
inset-0
border
border-transparent
rounded-3xl
group-hover:border-[#D4AF37]/50
transition
duration-500
"

/>







{/* CONTENT */}



<div

className="
absolute
bottom-0
p-6
text-white
"

>


<div

className="
flex
items-center
justify-between
"

>


<span

className="
text-4xl
font-serif
font-bold
text-[#D4AF37]/80
"

>

{state.short}

</span>



<MapPin

size={20}

className="
text-[#D4AF37]
"

/>



</div>





<h3

className="
mt-3
text-2xl
font-bold
font-serif
"

>

{state.name}

</h3>





<p

className="
mt-2
text-sm
text-white/70
"

>

{state.highlight}

</p>





<div

className="
mt-4
flex
flex-wrap
gap-2
"

>


<span

className="
text-xs
px-3
py-1
rounded-full
bg-white/10
border
border-white/20
"

>

🛕 {state.temples}

</span>



<span

className="
text-xs
px-3
py-1
rounded-full
bg-[#D4AF37]/20
text-[#F8E7A1]
"

>

🎉 {state.festival}

</span>



</div>





<button

className="
mt-5
flex
items-center
gap-2
text-sm
font-semibold
text-[#D4AF37]
"

>

Explore State

<ArrowRight size={15}/>

</button>



</div>



</motion.div>


))

}



</div>







{/* ALL STATES BUTTON */}



<div

className="
mt-14
flex
justify-center
"

>


<button

className="
px-8
py-4
rounded-full
bg-gradient-to-r
from-[#D4AF37]
to-[#9A6B00]
text-[#061326]
font-bold
flex
items-center
gap-3
hover:scale-105
transition
"

>

Explore All Indian States

<ArrowRight size={18}/>

</button>


</div>






</div>





</section>


)

}


export default StatesExplorer;