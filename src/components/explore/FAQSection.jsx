import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";


const FAQSection = () => {


const [active,setActive] = useState(null);



const faqs = [

{
number:"01",
question:"What can I explore on DevYatra?",
answer:
"Discover India's sacred temples, pilgrimage destinations, festivals, heritage places and cultural stories through DevYatra."
},

{
number:"02",
question:"Can I explore destinations state wise?",
answer:
"Explore spiritual destinations across India's states with detailed information about cities, traditions and historical importance."
},

{
number:"03",
question:"Does DevYatra provide festival information?",
answer:
"Learn about India's festivals, their origins, rituals and cultural significance throughout the year."
},

{
number:"04",
question:"Can I plan my spiritual journey?",
answer:
"Create meaningful journeys with destination knowledge, heritage insights and travel planning guidance."
},

{
number:"05",
question:"Will more destinations be added?",
answer:
"DevYatra will continuously grow with more temples, cities, festivals and hidden heritage locations."
}

];



return (

<section

className="
relative
py-32
bg-[#061326]
overflow-hidden
"

>



{/* GOLD LIGHT */}

<div

className="
absolute
top-[-100px]
right-[-100px]
w-[500px]
h-[500px]
bg-[#D4AF37]/20
rounded-full
blur-[140px]
"

/>


<div

className="
absolute
bottom-[-150px]
left-[-100px]
w-[450px]
h-[450px]
bg-blue-500/20
rounded-full
blur-[140px]
"

/>





<div

className="
absolute
inset-0
bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_40%)]
"

/>





<div

className="
relative
z-10
max-w-7xl
mx-auto
px-5
sm:px-8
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
px-6
py-2
rounded-full
bg-white/10
border
border-[#D4AF37]/30
backdrop-blur-xl
text-[#D4AF37]
"

>

<Sparkles size={16}/>

DevYatra Knowledge Center

</div>




<h2

className="
mt-7
text-4xl
sm:text-5xl
md:text-6xl
font-serif
font-bold
text-white
"

>

Everything About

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

Bharat's Heritage

</span>


</h2>




<p

className="
mt-5
text-white/70
text-lg
"

>

Discover answers about India's sacred places,
traditions and cultural journeys.

</p>


</motion.div>







{/* FAQ WRAPPER */}



<div

className="
mt-20
grid
lg:grid-cols-[1fr_2fr]
gap-12
items-start
"

>



{/* LEFT SIDE */}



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
hidden
lg:block
sticky
top-20
"

>


<div

className="
rounded-[40px]
p-8
bg-white/5
border
border-white/10
backdrop-blur-xl
"

>


<div

className="
text-7xl
"

>
🪔
</div>



<h3

className="
mt-6
text-3xl
font-serif
text-white
"

>

Preserving

<span

className="
block
text-[#D4AF37]
"

>

Indian Heritage

</span>

</h3>



<p

className="
mt-4
text-white/60
leading-relaxed
"

>

Every destination has a story.
DevYatra helps you discover them.

</p>


</div>


</motion.div>









{/* RIGHT */}



<div

className="
space-y-5
"

>


{

faqs.map((item,index)=>(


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

viewport={{
once:true
}}

transition={{
delay:index*.1
}}

className="
relative
rounded-3xl
bg-white/10
border
border-white/10
backdrop-blur-xl
overflow-hidden
"

>



<button

onClick={()=>setActive(
active===index ? null:index
)}

className="
w-full
flex
items-center
gap-5
p-6
sm:p-8
"

>



<span

className="
text-[#D4AF37]
font-serif
text-xl
"

>

{item.number}

</span>




<span

className="
flex-1
text-left
text-white
font-semibold
text-base
sm:text-xl
"

>

{item.question}

</span>




<ChevronDown

className={`
text-[#D4AF37]
transition
${active===index?"rotate-180":""}
`}

/>


</button>






<motion.div

initial={false}

animate={{

height:
active===index
?"auto"
:0

}}

className="
overflow-hidden
"

>


<p

className="
px-6
sm:px-8
pb-7
text-white/70
leading-relaxed
"

>

{item.answer}

</p>


</motion.div>



</motion.div>


))


}


</div>



</div>





</div>


</section>

)

}


export default FAQSection;