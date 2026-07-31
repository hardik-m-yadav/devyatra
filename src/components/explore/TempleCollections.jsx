import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { templeCollections } from "../../data/templeCollections";


const TempleCollections = () => {


return (

<section

className="
relative
py-24
bg-[#050E20]
overflow-hidden
"

>


{/* Background Glow */}

<div

className="
absolute
top-20
left-[-150px]
w-[400px]
h-[400px]
bg-blue-500/20
rounded-full
blur-[120px]
"

/>


<div

className="
absolute
bottom-10
right-[-150px]
w-[400px]
h-[400px]
bg-[#D4AF37]/20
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
text-sm
backdrop-blur-xl
"

>

<Sparkles size={16}/>

Explore Temple Collections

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

Sacred Temple Worlds

</span>

</h2>





<p

className="
mt-5
text-white/70
text-lg
"

>

Explore temples through curated collections,
heritage stories and spiritual experiences.

</p>


</motion.div>







{/* CARDS */}



<div

className="
mt-16
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-8
"

>


{

templeCollections.map((item,index)=>(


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
delay:index*0.1,
duration:0.6
}}


whileHover={{
y:-12
}}


className="
group
relative
h-[380px]
rounded-3xl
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





{/* DARK OVERLAY */}



<div

className="
absolute
inset-0
bg-gradient-to-t
from-[#050E20]
via-[#050E20]/60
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
text-4xl
"

>

{item.icon}

</div>





<h3

className="
mt-4
text-2xl
font-serif
font-bold
"

>

{item.title}

</h3>





<p

className="
mt-2
text-sm
text-[#F8E7A1]
"

>

{item.count}

</p>





<p

className="
mt-3
text-white/70
text-sm
leading-relaxed
"

>

{item.description}

</p>





<button

className="
mt-5
flex
items-center
gap-2
text-[#D4AF37]
font-semibold
"

>

Explore Collection

<ArrowRight size={16}/>

</button>


</div>







{/* GOLD BORDER EFFECT */}



<div

className="
absolute
inset-0
rounded-3xl
border
border-transparent
group-hover:border-[#D4AF37]/60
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


export default TempleCollections;