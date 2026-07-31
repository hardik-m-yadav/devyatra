import { motion } from "framer-motion";
import {
  Sparkles,
  Landmark,
  Map,
  Heart
} from "lucide-react";


const SacredVision = () => {


const features = [
{
icon:<Landmark/>,
title:"Ancient Heritage",
text:"Explore thousands of temples, monuments and sacred places preserved through generations."
},

{
icon:<Map/>,
title:"Spiritual Journeys",
text:"Discover pilgrimage routes, locations, timings and travel guidance across India."
},

{
icon:<Heart/>,
title:"Connected Devotion",
text:"Bringing India's spiritual traditions closer through technology."
}

];



return (

<section

className="
relative
py-24
md:py-32
bg-[#050816]
overflow-hidden
"

>


{/* Glow */}

<div

className="
absolute
top-20
left-0
w-[400px]
h-[400px]
bg-yellow-500/10
blur-[140px]
rounded-full
"

/>





<div

className="
max-w-7xl
mx-auto
px-6
relative
z-10
"

>


<div

className="
grid
lg:grid-cols-2
gap-16
items-center
"

>




{/* LEFT CONTENT */}


<motion.div

initial={{
opacity:0,
x:-50
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

>



<div

className="
inline-flex
items-center
gap-2
text-yellow-400
mb-5
"

>

<Sparkles size={18}/>

Our Sacred Vision

</div>





<h2

className="
text-4xl
sm:text-5xl
md:text-6xl
font-serif
font-bold
text-white
leading-tight
"

>


Preserving India's


<br/>


<span

className="
bg-gradient-to-r
from-yellow-300
via-orange-400
to-yellow-600
text-transparent
bg-clip-text
"

>

Spiritual Legacy

</span>


</h2>





<p

className="
mt-6
text-gray-400
text-lg
leading-relaxed
"

>

DevYatra is a digital platform dedicated to showcasing
India's magnificent temples, sacred traditions and
cultural heritage.


</p>



<p

className="
mt-5
text-gray-400
leading-relaxed
"

>

From ancient Jyotirlingas to historic monuments,
DevYatra helps travellers and devotees discover the
stories, architecture and spirituality behind every
sacred destination.

</p>







</motion.div>








{/* RIGHT VISUAL */}


<motion.div

initial={{

opacity:0,
x:50

}}

whileInView={{

opacity:1,
x:0

}}

viewport={{
once:true
}}

className="
relative
"

>


<div

className="
relative
rounded-[40px]
overflow-hidden
border
border-yellow-400/20
shadow-2xl
"

>


<img

src="
https://images.unsplash.com/photo-1604608672516-f1b8f3d6c4a8?auto=format&fit=crop&w=1200&q=90
"

alt="Temple Heritage"

className="
w-full
h-[500px]
object-cover
"

/>



<div

className="
absolute
inset-0
bg-gradient-to-t
from-black
via-black/20
to-transparent
"

/>


</div>





{/* Floating Badge */}


<motion.div

animate={{

y:[0,-12,0]

}}

transition={{

duration:4,
repeat:Infinity

}}

className="
absolute
bottom-8
left-8
right-8
bg-white/10
backdrop-blur-xl
border
border-white/20
rounded-3xl
p-5
"

>


<div

className="
grid
grid-cols-3
gap-4
text-center
"

>


<div>

<h3

className="
text-2xl
font-bold
text-yellow-400
"

>

500+

</h3>

<p className="text-xs text-gray-300">
Temples
</p>

</div>



<div>

<h3

className="
text-2xl
font-bold
text-yellow-400
"

>

28

</h3>

<p className="text-xs text-gray-300">
States
</p>

</div>



<div>

<h3

className="
text-2xl
font-bold
text-yellow-400
"

>

∞

</h3>

<p className="text-xs text-gray-300">
Stories
</p>

</div>



</div>


</motion.div>





</motion.div>




</div>






{/* Feature Cards */}


<div

className="
mt-20
grid
md:grid-cols-3
gap-6
"

>


{
features.map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:index*.15
}}

viewport={{
once:true
}}

whileHover={{
y:-8
}}

className="
p-7
rounded-3xl
bg-white/5
border
border-white/10
hover:border-yellow-400/40
transition
"

>


<div

className="
text-yellow-400
mb-5
"

>

{item.icon}

</div>



<h3

className="
text-xl
font-serif
font-bold
text-white
"

>

{item.title}

</h3>


<p

className="
mt-3
text-gray-400
text-sm
leading-relaxed
"

>

{item.text}

</p>



</motion.div>


))

}



</div>



</div>


</section>


)

}


export default SacredVision;