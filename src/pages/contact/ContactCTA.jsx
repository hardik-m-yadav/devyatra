import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles
} from "lucide-react";


const ContactCTA = () => {


return (

<section className="
relative
overflow-hidden
bg-[#050816]
py-20

sm:py-28
">


{/* Glow */}

<div className="
absolute
left-1/2
top-1/2
h-72
w-72
-translate-x-1/2
-translate-y-1/2
rounded-full
bg-amber-500/20
blur-[120px]

sm:h-[450px]
sm:w-[450px]
"/>



<div className="
relative
mx-auto
max-w-6xl
px-5

sm:px-6
lg:px-8
">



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
duration:.7
}}

className="
relative
overflow-hidden
rounded-[35px]
border
border-white/10
bg-gradient-to-br
from-white/10
to-white/5
px-6
py-14
text-center
backdrop-blur-xl

sm:px-10
md:py-20
"

>




{/* Background Image */}

<div

className="
absolute
inset-0
bg-cover
bg-center
opacity-20
"

style={{

backgroundImage:

"url(https://images.unsplash.com/photo-1479839672679-a46483c0e7c8)"

}}

/>





<div className="
relative
z-10
">



<motion.div

animate={{

rotate:[0,10,0]

}}

transition={{

duration:4,
repeat:Infinity

}}

className="
mx-auto
flex
h-16
w-16
items-center
justify-center
rounded-full
bg-gradient-to-br
from-amber-400
to-orange-500
"

>


<Sparkles
className="text-black"
size={28}
/>


</motion.div>





<h2 className="
mt-8
text-3xl
font-bold
text-white

sm:text-4xl
md:text-6xl
">


Begin Your


<span className="
block
bg-gradient-to-r
from-amber-300
via-yellow-400
to-orange-500
bg-clip-text
text-transparent
">

Sacred Journey

</span>


</h2>




<p className="
mx-auto
mt-5
max-w-2xl
text-sm
leading-7
text-gray-300

sm:text-base
md:text-lg
">


Explore India's ancient temples,
festivals and spiritual heritage
with DevYatra.

</p>




<div className="
mt-10
flex
flex-col
gap-4

sm:flex-row
sm:justify-center
">



<Link

to="/temples"

className="
flex
items-center
justify-center
gap-2
rounded-full
bg-gradient-to-r
from-amber-400
to-orange-500
px-8
py-4
font-semibold
text-black
transition
hover:scale-105
"

>

Explore Temples

<ArrowRight size={20}/>

</Link>




<Link

to="/contact"

className="
rounded-full
border
border-white/20
px-8
py-4
font-semibold
text-white
transition
hover:border-amber-400
hover:text-amber-300
"

>

Contact Us

</Link>



</div>



</div>



</motion.div>



</div>


</section>

)

}


export default ContactCTA;