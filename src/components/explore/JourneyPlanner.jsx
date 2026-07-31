import { motion } from "framer-motion";
import { MapPin, Sparkles, CalendarDays, ArrowRight } from "lucide-react";


const JourneyPlanner = () => {


const interests = [
    {
        icon:"🛕",
        title:"Temples"
    },
    {
        icon:"🎉",
        title:"Festivals"
    },
    {
        icon:"🏛️",
        title:"Heritage"
    },
    {
        icon:"🧘",
        title:"Spiritual Retreat"
    }
];


const durations = [
    "1 Day",
    "3 Days",
    "7 Days",
    "15+ Days"
];



return (

<section

className="
relative
py-28
bg-[#050B18]
overflow-hidden
"

>


{/* Background Glow */}

<div

className="
absolute
top-20
left-[-150px]
w-[450px]
h-[450px]
rounded-full
bg-[#D4AF37]/20
blur-[120px]
"

/>


<div

className="
absolute
bottom-0
right-[-150px]
w-[400px]
h-[400px]
rounded-full
bg-blue-500/20
blur-[120px]
"

/>




<div

className="
relative
z-10
max-w-6xl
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

Personal Travel Experience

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


Plan Your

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

Spiritual Journey

</span>


</h2>



<p

className="
mt-5
text-white/70
max-w-2xl
mx-auto
"

>

Create a personalized pilgrimage experience
based on your destination, interests and time.

</p>


</motion.div>







{/* PLANNER BOX */}


<motion.div

initial={{
opacity:0,
scale:.95
}}

whileInView={{
opacity:1,
scale:1
}}

viewport={{
once:true
}}

transition={{
duration:.6
}}

className="
mt-16
rounded-[35px]
bg-white/10
backdrop-blur-xl
border
border-white/10
p-6
sm:p-10
"

>



<div

className="
grid
lg:grid-cols-2
gap-10
"

>



{/* LEFT */}


<div>


<h3

className="
text-white
text-2xl
font-serif
font-bold
"

>

Where do you want to explore?

</h3>



<div

className="
mt-5
flex
items-center
gap-3
bg-black/20
border
border-white/10
rounded-2xl
px-5
py-4
text-white/60
"

>

<MapPin className="text-[#D4AF37]"/>

Select Destination

</div>






<h3

className="
mt-8
text-white
text-2xl
font-serif
font-bold
"

>

Choose Experience

</h3>




<div

className="
mt-5
grid
grid-cols-2
gap-4
"

>

{

interests.map((item)=>(


<div

key={item.title}

className="
cursor-pointer
rounded-2xl
border
border-white/10
bg-white/5
p-4
text-center
text-white
hover:border-[#D4AF37]
transition
"

>

<div

className="
text-3xl
"

>

{item.icon}

</div>


<p className="mt-2">

{item.title}

</p>


</div>


))

}


</div>


</div>








{/* RIGHT */}

<div>


<h3

className="
text-white
text-2xl
font-serif
font-bold
"

>

How much time do you have?

</h3>




<div

className="
mt-5
grid
grid-cols-2
gap-4
"

>

{

durations.map((day)=>(


<button

key={day}

className="
rounded-2xl
border
border-white/10
bg-white/5
py-4
text-white
hover:bg-[#D4AF37]
hover:text-[#050B18]
transition
"

>

{day}

</button>


))

}


</div>





<div

className="
mt-10
p-6
rounded-3xl
bg-gradient-to-br
from-[#D4AF37]/20
to-transparent
border
border-[#D4AF37]/30
"

>


<div

className="
flex
items-center
gap-3
text-[#D4AF37]
"

>

<CalendarDays/>

Smart Journey Recommendation

</div>



<p

className="
mt-3
text-white/70
"

>

Our travel assistant will create a route
with temples, festivals and heritage places.

</p>


</div>






<button

className="
mt-8
w-full
flex
justify-center
items-center
gap-3
py-4
rounded-full
bg-gradient-to-r
from-[#D4AF37]
to-[#9A6B00]
font-bold
text-[#050B18]
hover:scale-105
transition
"

>

Create My Journey

<ArrowRight/>

</button>


</div>



</div>



</motion.div>




</div>


</section>

)

}


export default JourneyPlanner;