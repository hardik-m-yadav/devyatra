import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { festivals } from "../../data/festivals";


const UpcomingFestivals = () => {


const upcoming = festivals.slice(0,6);



return (

<section className="
relative
py-24
bg-[#050816]
overflow-hidden
">


{/* Background Glow */}

<div className="
absolute
top-0
left-1/2
-translate-x-1/2
w-[500px]
h-[300px]
bg-amber-500/10
blur-[140px]
rounded-full
"/>



<div className="
relative
max-w-7xl
mx-auto
px-6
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

className="
text-center
mb-16
"

>


<p className="
text-amber-400
uppercase
tracking-[0.3em]
text-sm
">

Upcoming Sacred Moments

</p>



<h2 className="
mt-4
text-4xl
md:text-6xl
font-serif
font-bold
text-white
">


Celebrate India's

<span className="
text-amber-400
">

 Divine Festivals

</span>


</h2>



<p className="
mt-5
text-gray-400
max-w-2xl
mx-auto
">

Plan your spiritual journey and experience
India's most beautiful celebrations.

</p>



</motion.div>






<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
">


{

upcoming.map((festival,index)=>(


<motion.div

key={festival.id}

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:index*0.15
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
bg-white/5
border
border-white/10
backdrop-blur-xl
shadow-2xl
"

>


{/* Image */}


<div className="
h-72
overflow-hidden
">


<img

src={festival.image}

alt={festival.title}

className="
w-full
h-full
object-cover
group-hover:scale-110
transition
duration-700
"

/>


</div>




{/* Gradient */}

<div className="
absolute
inset-0
bg-gradient-to-t
from-black
via-black/20
to-transparent
"/>




<div className="
absolute
bottom-0
p-6
text-white
">


<p className="
text-amber-400
text-sm
">

{festival.month}

</p>



<h3 className="
text-3xl
font-serif
font-bold
mt-2
">

{festival.title}

</h3>



<p className="
text-gray-300
mt-2
line-clamp-2
">

{festival.description}

</p>



<Link

to={`/festivals/${festival.slug}`}

className="
inline-block
mt-5
px-5
py-2
rounded-full
bg-amber-400
text-black
font-semibold
text-sm
hover:bg-orange-400
transition
"

>

Explore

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


export default UpcomingFestivals;