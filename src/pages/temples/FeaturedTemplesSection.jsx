import React from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Sparkles } from "lucide-react";
import temples from "../../data/temples";
import { Link } from "react-router-dom";


const featuredTemplesSection = [
  "Kedarnath Temple",
  "Somnath Temple",
  "Kailasa Temple",
  "Jagannath Temple",
  "Grishneshwar Jyotirlinga Temple",
  "Mahakaleshwar Temple"
];


const FeaturedTemplesSection = () => {


const templesData = temples.filter((temple)=>
  featuredTemplesSection.includes(temple.name)
);



return (

<section
className="
relative
py-24
bg-[#050816]
overflow-hidden
"
>


{/* Background Glow */}

<div
className="
absolute
top-20
left-10
w-72
h-72
bg-yellow-500/10
blur-[120px]
rounded-full
"
/>


<div
className="
absolute
bottom-10
right-10
w-80
h-80
bg-orange-500/10
blur-[120px]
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

transition={{
duration:.8
}}

viewport={{
once:true
}}

className="
text-center
mb-16
"

>


<div
className="
flex
justify-center
items-center
gap-2
text-yellow-400
mb-4
"
>

<Sparkles size={20}/>

<span
className="
uppercase
tracking-[4px]
text-sm
"
>
Sacred Destinations
</span>

</div>



<h2
className="
text-4xl
md:text-6xl
font-serif
font-bold
bg-gradient-to-r
from-yellow-300
via-orange-400
to-yellow-600
text-transparent
bg-clip-text
"
>

Featured Temples Of India

</h2>


<p
className="
text-gray-400
mt-5
max-w-2xl
mx-auto
text-lg
"
>

Discover India's most divine temples,
ancient architecture and spiritual heritage.

</p>


</motion.div>





{/* Cards */}


<div
className="
grid
sm:grid-cols-2
lg:grid-cols-3
gap-8
"
>


{

temples.slice(0,6).map((temple,index)=>(


<motion.div

key={temple.id}

initial={{
opacity:0,
y:60
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:.6,
delay:index*.15
}}

viewport={{
once:true
}}


whileHover={{
y:-10
}}

className="
group
relative
rounded-3xl
overflow-hidden
border
border-yellow-400/20
bg-white/5
backdrop-blur-xl
shadow-xl
"

>


{/* Image */}

<div
className="
h-[360px]
overflow-hidden
"
>


<img

src={temple.image}

alt={temple.name}

className="
w-full
h-full
object-cover
transition
duration-700
group-hover:scale-110
"

/>


<div
className="
absolute
inset-0
bg-gradient-to-t
from-black
via-black/40
to-transparent
"
/>


</div>





{/* Content */}

<div
className="
absolute
bottom-0
p-6
w-full
"
>


<div
className="
inline-flex
items-center
gap-2
bg-yellow-400/20
border
border-yellow-400/30
px-3
py-1
rounded-full
text-yellow-300
text-xs
mb-3
"
>

<Sparkles size={13}/>

{temple.category}

</div>




<h3
className="
text-2xl
font-serif
font-bold
text-white
"
>

{temple.name}

</h3>



<div
className="
flex
items-center
gap-2
text-gray-300
mt-2
text-sm
"
>

<MapPin size={15}
className="text-yellow-400"
/>

{temple.location}

</div>




<Link


to={`/temples/${temple.slug}`}

className="
mt-5
flex
items-center
gap-2
text-yellow-400
font-semibold
group-hover:gap-4
transition-all
"

>

Explore Temple

<ArrowRight size={18}/>

</Link>



</div>



</motion.div>


))


}


</div>



</div>



</section>

)


}


export default FeaturedTemplesSection;