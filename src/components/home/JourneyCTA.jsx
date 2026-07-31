import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";


const JourneyCTA = () => {


return (

<section

className="
relative
py-32
overflow-hidden
bg-[#071A33]
"

>


{/* Background Glow */}

<div

className="
absolute
top-0
left-1/2
-translate-x-1/2
w-[700px]
h-[400px]
bg-[#D4AF37]/20
blur-[150px]
rounded-full
"

/>


<div

className="
absolute
inset-0
bg-gradient-to-b
from-transparent
via-[#071A33]/50
to-[#050B18]
"

/>



<div

className="
relative
max-w-6xl
mx-auto
px-6
"

>


<motion.div

initial={{
opacity:0,
scale:0.9
}}

whileInView={{
opacity:1,
scale:1
}}

viewport={{
once:true
}}

transition={{
duration:0.8
}}

className="
relative
rounded-[40px]
overflow-hidden
border
border-[#D4AF37]/30
bg-white/5
backdrop-blur-xl
px-8
py-20
text-center
"

>


<img

src="
https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80
"

alt="Temple"

className="
absolute
inset-0
w-full
h-full
object-cover
opacity-20
"

/>


<div

className="
absolute
inset-0
bg-gradient-to-b
from-[#071A33]/60
to-[#071A33]
"

/>



<div

className="
relative
z-10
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
mx-auto
w-fit
mb-8
px-6
py-3
rounded-full
bg-white/10
border
border-[#D4AF37]/30
backdrop-blur-md
text-[#D4AF37]
flex
items-center
gap-3
"

>

<Sparkles size={18}/>

Begin Your Sacred Journey

</motion.div>



<h2

className="
text-4xl
md:text-6xl
font-serif
font-bold
text-[#FFF8E7]
leading-tight
"

>

Discover The

<span

className="
text-[#D4AF37]
"

>

 Eternal Soul

</span>

Of Bharat

</h2>



<p

className="
mt-6
max-w-3xl
mx-auto
text-lg
text-[#B8C7DD]
leading-8
"

>

Explore thousands of temples, festivals and spiritual destinations
that carry India's timeless heritage.

</p>




<div

className="
mt-10
flex
justify-center
flex-wrap
gap-5
"

>


<motion.button

whileHover={{
scale:1.05
}}

className="
flex
items-center
gap-3
px-8
py-4
rounded-full
bg-[#D4AF37]
text-[#071A33]
font-bold
"

>

<Link to="festivals">
Explore Festivals
</Link>


<ArrowRight size={20}/>

</motion.button>



<button

className="
px-8
py-4
rounded-full
border
border-white/30
bg-white/10
backdrop-blur-md
text-white
hover:bg-white/20
transition
"

>


    <Link  to="temples">
      Plan Your Yatra
    </Link>



</button>


</div>


</div>


</motion.div>


</div>


</section>


)

}


export default JourneyCTA;