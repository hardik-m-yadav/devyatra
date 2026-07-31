import { motion } from "framer-motion";
import { 
  MapPin,
  ArrowLeft,
  Sparkles,
  Calendar,
  Navigation,
  Landmark,
  Compass,
  ChevronRight
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";
import { spiritualDestinations } from "../../data/destinations";


export default function DestinationDetails(){

const {slug}=useParams();

const navigate=useNavigate();


const destination = spiritualDestinations.find(
(item)=>item.slug===slug
);



if(!destination){

return (

<div className="
min-h-screen
bg-[#061326]
flex
items-center
justify-center
">

<h1 className="
text-white
text-4xl
font-serif
">

Destination Not Found

</h1>

</div>

)

}



return (

<section className="
relative
min-h-screen
bg-[#061326]
overflow-hidden
pb-24
">


{/* BACKGROUND GLOW */}


<div className="
absolute
top-0
right-[-150px]
w-[500px]
h-[500px]
rounded-full
bg-[#D4AF37]/20
blur-[140px]
"/>


<div className="
absolute
bottom-0
left-[-150px]
w-[450px]
h-[450px]
rounded-full
bg-blue-500/20
blur-[140px]
"/>





{/* HERO IMAGE */}


<div className="
relative
h-[70vh]
min-h-[550px]
overflow-hidden
">


<img

src={destination.image}

alt={destination.title}

className="
absolute
inset-0
w-full
h-full
object-cover
scale-105
"

/>



{/* OVERLAY */}

<div className="
absolute
inset-0
bg-gradient-to-b
from-[#061326]/20
via-[#061326]/60
to-[#061326]
"/>




{/* TOP BAR */}


<div className="
absolute
top-8
left-0
right-0
z-20
max-w-7xl
mx-auto
px-5
sm:px-8
">


<button

onClick={()=>navigate(-1)}

className="
flex
items-center
gap-2
px-5
py-3
rounded-full
bg-white/10
border
border-white/20
backdrop-blur-xl
text-white
hover:border-[#D4AF37]
hover:text-[#D4AF37]
transition
"

>

<ArrowLeft size={18}/>

Back

</button>


</div>





{/* HERO CONTENT */}


<div className="
absolute
bottom-10
left-0
right-0
z-10
max-w-7xl
mx-auto
px-5
sm:px-8
">


<motion.div

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.8
}}

className="
max-w-4xl
"

>



<div className="
inline-flex
items-center
gap-2
px-5
py-2
rounded-full
bg-white/10
border
border-[#D4AF37]/40
backdrop-blur-xl
text-[#D4AF37]
text-sm
"

>

<Sparkles size={16}/>

Sacred Destination

</div>





<h1 className="
mt-5
text-4xl
sm:text-5xl
md:text-7xl
font-serif
font-bold
text-white
leading-tight
">


{destination.title}


</h1>




<div className="
mt-5
flex
flex-wrap
gap-4
"


>


<div className="
flex
items-center
gap-2
px-4
py-2
rounded-full
bg-black/30
backdrop-blur-xl
text-white/90
"

>

<MapPin

size={16}

className="text-[#D4AF37]"

/>

{destination.places}

</div>




<div className="
px-4
py-2
rounded-full
bg-[#D4AF37]/20
border
border-[#D4AF37]/40
text-[#F8E7A1]
text-sm
"

>

{destination.category}

</div>



</div>



</motion.div>


</div>


</div>




{/* MAIN CONTENT */}

<div className="
relative
z-10
max-w-7xl
mx-auto
px-5
sm:px-8
mt-10
">





{/* INTRO CARD */}

<motion.div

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

className="
rounded-3xl
bg-white/10
border
border-white/10
backdrop-blur-2xl
p-6
sm:p-10
"

>


<div className="
flex
items-center
gap-3
text-[#D4AF37]
"

>

<Landmark size={22}/>

<h2 className="
text-2xl
sm:text-3xl
font-serif
font-bold
">

About This Sacred Place

</h2>


</div>



<p className="
mt-5
text-white/70
leading-relaxed
text-base
sm:text-lg
">

{destination.description}

</p>


</motion.div>






{/* HISTORY + ARCHITECTURE */}


<div className="
grid
md:grid-cols-2
gap-6
mt-8
">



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

className="
rounded-3xl
bg-white/10
border
border-white/10
backdrop-blur-xl
p-6
sm:p-8
"

>


<div className="
flex
items-center
gap-3
text-[#D4AF37]
"

>

<Compass size={22}/>

<h3 className="
text-2xl
font-serif
font-bold
text-white
">

History

</h3>


</div>



<p className="
mt-4
text-white/70
leading-relaxed
">

{destination.history}

</p>


</motion.div>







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

className="
rounded-3xl
bg-white/10
border
border-white/10
backdrop-blur-xl
p-6
sm:p-8
"

>


<div className="
flex
items-center
gap-3
text-[#D4AF37]
"

>

<Landmark size={22}/>


<h3 className="
text-2xl
font-serif
font-bold
text-white
">

Architecture

</h3>


</div>



<p className="
mt-4
text-white/70
leading-relaxed
">

{destination.architecture}

</p>


</motion.div>



</div>








{/* TRAVEL INFORMATION */}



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
mt-8
rounded-3xl
bg-gradient-to-br
from-white/10
to-white/5
border
border-white/10
backdrop-blur-xl
p-6
sm:p-10
"

>



<h2 className="
text-3xl
font-serif
font-bold
text-white
flex
items-center
gap-3
">

<Navigation

className="text-[#D4AF37]"

/>

Travel Information

</h2>





<div className="
grid
sm:grid-cols-2
gap-6
mt-8
">



<div className="
rounded-2xl
bg-black/20
border
border-white/10
p-5
"


>

<div className="
flex
items-center
gap-2
text-[#D4AF37]
font-semibold
"

>

<Calendar size={18}/>

Best Time To Visit

</div>



<p className="
mt-3
text-white/70
">

{destination.bestTime}

</p>


</div>






<div className="
rounded-2xl
bg-black/20
border
border-white/10
p-5
"

>


<div className="
flex
items-center
gap-2
text-[#D4AF37]
font-semibold
"

>

<Navigation size={18}/>

How To Reach

</div>



<p className="
mt-3
text-white/70
">

{destination.howToReach}

</p>


</div>



</div>



</motion.div>









{/* NEARBY PLACES */}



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
mt-8
"

>


<h2 className="
text-3xl
font-serif
font-bold
text-white
mb-6
">

Nearby Places

</h2>



<div className="
grid
sm:grid-cols-2
lg:grid-cols-3
gap-5
">


{
destination.nearby.map((place,index)=>(


<motion.div

key={index}

whileHover={{
y:-8,
scale:1.03
}}

className="
flex
items-center
justify-between
rounded-2xl
bg-white/10
border
border-white/10
backdrop-blur-xl
p-5
text-white
"

>


<span>

{place}

</span>


<ChevronRight

size={18}

className="
text-[#D4AF37]
"

/>


</motion.div>


))

}


</div>


</motion.div>









{/* FINAL CTA */}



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

className="
mt-16
rounded-3xl
p-8
sm:p-12
text-center
bg-gradient-to-r
from-[#D4AF37]/20
to-blue-500/20
border
border-[#D4AF37]/30
"

>


<h2 className="
text-3xl
sm:text-4xl
font-serif
font-bold
text-white
">

Continue Exploring Bharat

</h2>



<p className="
mt-3
text-white/70
">

Discover more sacred destinations and hidden heritage gems.

</p>



<button

onClick={()=>navigate("/destinations")}

className="
mt-6
px-8
py-4
rounded-full
bg-gradient-to-r
from-[#D4AF37]
to-[#9A6B00]
text-[#061326]
font-bold
hover:scale-105
transition
"

>

Explore More Destinations

</button>



</motion.div>



</div>


</section>

);

}