import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, ArrowDown } from "lucide-react";


const AboutHero = () => {


return (

<section
className="
relative
h-screen
overflow-hidden
bg-[#030712]
flex
items-center
justify-center
"
>


{/* Main Background */}

<div className="absolute inset-0">


<img

src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2200&q=90"

alt="Indian Temple"

className="
w-full
h-full
object-cover
scale-110
opacity-35
"

/>



<div
className="
absolute
inset-0
bg-gradient-to-b
from-[#030712]/60
via-[#030712]/75
to-[#030712]
"
/>


</div>






{/* Golden Divine Glow */}


<motion.div

animate={{

scale:[1,1.25,1],
opacity:[0.3,0.5,0.3]

}}

transition={{

duration:8,
repeat:Infinity

}}

className="
absolute
bottom-0
w-[700px]
h-[700px]
bg-yellow-500/20
rounded-full
blur-[180px]
"

/>







{/* Floating Divine Particles */}


{
Array.from({length:12}).map((_,i)=>(


<motion.span

key={i}

animate={{

y:[0,-120,0],
opacity:[0,1,0]

}}

transition={{

duration:5+i%3,
repeat:Infinity,
delay:i*.5

}}

className="
absolute
w-1.5
h-1.5
bg-yellow-400
rounded-full
"

style={{

left:`${10+i*7}%`,
bottom:`${20+i*3}%`

}}

/>


))
}







{/* Content */}


<div
className="
relative
z-20
text-center
px-6
max-w-6xl
"
>




<motion.div

initial={{
opacity:0,
y:-30
}}

animate={{
opacity:1,
y:0
}}

className="
inline-flex
items-center
gap-2
px-5
py-2
mt-20
rounded-full
bg-yellow-400/10
border
border-yellow-400/30
text-yellow-300
"

>

<Sparkles size={18}/>

Discover India's Spiritual Heritage


</motion.div>







<motion.h1

initial={{

opacity:0,
scale:.9

}}

animate={{

opacity:1,
scale:1

}}

transition={{

duration:1

}}

className="
mt-8
font-serif
font-bold
text-6xl
sm:text-7xl
md:text-9xl
leading-tight
"

>


Where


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

Faith

</span>


<br/>


Meets History


</motion.h1>







<motion.p

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:.8
}}

className="
mt-8
max-w-3xl
mx-auto
text-gray-300
text-lg
md:text-xl
"

>

DevYatra is a digital gateway to India's ancient temples,
sacred traditions, festivals and timeless stories that
connect millions of hearts with spirituality.

</motion.p>









<div
className="
mt-10
flex
justify-center
gap-5
flex-wrap
"
>


<Link

to="/temples"

className="
px-10
py-4
rounded-full
bg-gradient-to-r
from-yellow-400
to-orange-500
text-black
font-semibold
shadow-xl
hover:scale-105
transition
"

>

Explore Temples

</Link>





<Link

to="/festivals"

className="
px-10
py-4
rounded-full
border
border-yellow-400/50
text-yellow-300
hover:bg-yellow-400/10
transition
"

>

Sacred Festivals

</Link>



</div>



</div>







{/* Bottom Temple Silhouette */}


<div
className="
absolute
bottom-0
left-0
right-0
h-40
bg-gradient-to-t
from-black
to-transparent
"
/>





{/* Scroll Indicator */}


<motion.div

animate={{

y:[0,15,0]

}}

transition={{

duration:2,
repeat:Infinity

}}

className="
absolute
bottom-8
text-yellow-400
"

>

<ArrowDown/>

</motion.div>





</section>


)

}


export default AboutHero;