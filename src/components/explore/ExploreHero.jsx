import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Sparkles,
  Compass
} from "lucide-react";


const heroImages = [

  "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGluZGlhbiUyMHN0YXRlc3xlbnwwfHwwfHx8MA%3D%3D",

  "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGluZGlhbiUyMHN0YXRlc3xlbnwwfHwwfHx8MA%3D%3D",

  "https://images.unsplash.com/photo-1561359313-0639aad49ca6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGluZGlhbiUyMHN0YXRlc3xlbnwwfHwwfHx8MA%3D%3D",

// "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2000&q=90",

// "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=2000&q=90",

// "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=2000&q=90",

"https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=2000&q=90"

];



const places = [

"Ayodhya",
"Varanasi",
"Kedarnath",
"Dwarka",
"Rameshwaram",
"Ujjain"

];




const ExploreHero =()=>{


const [active,setActive]=useState(0);



useEffect(()=>{


const interval=setInterval(()=>{

setActive(prev=>(prev+1)%heroImages.length)

},7000)



return()=>clearInterval(interval);


},[])




return(


<section

className="
relative
min-h-screen
overflow-hidden
flex
items-center
"

>


{/* IMAGE SLIDER */}


<AnimatePresence mode="wait">


<motion.img

key={active}

src={heroImages[active]}

initial={{

opacity:0,
scale:1.15

}}

animate={{

opacity:1,
scale:1

}}

exit={{

opacity:0

}}

transition={{

duration:2

}}

className="
absolute
inset-0
w-full
h-full
object-cover
"

/>


</AnimatePresence>






{/* DARK PREMIUM OVERLAY */}



<div

className="
absolute
inset-0
bg-[#061326]/65
"

/>



<div

className="
absolute
inset-0
bg-gradient-to-b
from-[#061326]/30
via-[#061326]/60
to-[#061326]
"

/>







{/* FLOATING LIGHTS */}



{
Array.from({length:12}).map((_,i)=>(


<motion.span

key={i}

animate={{

y:[0,-40,0],
opacity:[0.2,0.8,0.2]

}}

transition={{

duration:4+i,
repeat:Infinity,
delay:i*.4

}}

className="
absolute
w-2
h-2
rounded-full
bg-[#D4AF37]
"

style={{

left:`${Math.random()*100}%`,
top:`${Math.random()*80}%`

}}


/>


))

}






{/* MANDALA GLOW */}



<motion.div

animate={{

rotate:360

}}

transition={{

duration:80,
repeat:Infinity,
ease:"linear"

}}

className="
absolute
right-[-150px]
top-32
w-[450px]
h-[450px]
rounded-full
border
border-[#D4AF37]/20
"

>



</motion.div>







{/* CONTENT */}



<div

className="
relative
z-10
w-full
max-w-7xl
mx-auto
px-6
pt-24
"

>


<motion.div

initial={{

opacity:0,
y:60

}}

animate={{

opacity:1,
y:0

}}

transition={{

duration:1

}}

className="
max-w-5xl
"

>




<motion.div

animate={{

y:[0,-8,0]

}}

transition={{

duration:4,
repeat:Infinity

}}

className="
inline-flex
items-center
gap-3
px-6
py-3
mt-7
rounded-full
bg-white/10
border
border-white/20
backdrop-blur-xl
text-[#D4AF37]
mb-8
"

>

<Sparkles size={18}/>

Explore Bharat's Legacy

</motion.div>







<h1

className="
text-white
font-serif
font-bold
text-5xl
sm:text-6xl
lg:text-8xl
leading-[1.05]
"

>


Journey Through


<br/>


<span

className="
text-transparent
bg-gradient-to-r
from-[#F8E7A1]
via-[#D4AF37]
to-[#9A6B00]
bg-clip-text
"

>

Sacred India

</span>


</h1>






<p

className="
mt-8
text-white/75
text-lg
md:text-xl
max-w-3xl
leading-relaxed
"

>

Discover thousands of temples, ancient cities,
spiritual destinations and cultural treasures
spread across Bharat.

</p>







{/* SEARCH BOX */}



<motion.div

initial={{

opacity:0,
scale:.9

}}

animate={{

opacity:1,
scale:1

}}

transition={{

delay:.5

}}

className="
mt-10
max-w-4xl
bg-white/10
border
border-white/20
backdrop-blur-2xl
rounded-3xl
p-3
"

>


<div

className="
flex
flex-col
md:flex-row
gap-3
"

>


<div

className="
flex
items-center
gap-3
flex-1
px-5
"

>

<Search

className="
text-[#D4AF37]
"

/>


<input

placeholder="
Search city, temple or destination...
"

className="
bg-transparent
outline-none
text-white
placeholder:text-white/50
w-full
"

/>


</div>





<button

className="
flex
items-center
justify-center
gap-2
px-8
py-4
rounded-2xl
bg-[#D4AF37]
text-[#061326]
font-bold
"

>

<Compass size={18}/>

Explore

</button>


</div>


</motion.div>









{/* PLACE TAGS */}



<div

className="
mt-8
flex
flex-wrap
gap-3
"

>


{
places.map(place=>(


<motion.div

key={place}

whileHover={{

scale:1.08,
y:-5

}}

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
text-white
text-sm
backdrop-blur-md
"

>

<MapPin

size={15}

className="
text-[#D4AF37]
"

/>

{place}

</motion.div>


))

}


</div>




</motion.div>


</div>




</section>


)

}



export default ExploreHero;