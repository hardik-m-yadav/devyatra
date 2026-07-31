import { motion } from "framer-motion";
import {
  MessageCircle,
  SearchCheck,
  Compass,
  Sparkles,
} from "lucide-react";


const steps = [

{
number:"01",
icon:MessageCircle,
title:"Send Your Query",
description:
"Share your questions about temples, festivals, pilgrimage or collaborations."
},


{
number:"02",
icon:SearchCheck,
title:"Team Reviews",
description:
"Our team understands your requirements and prepares the right guidance."
},


{
number:"03",
icon:Compass,
title:"Get Guidance",
description:
"Receive helpful information to plan your spiritual exploration."
},


{
number:"04",
icon:Sparkles,
title:"Begin Your Journey",
description:
"Explore India's heritage with confidence and meaningful experiences."
}

];



const SupportProcess =()=>{


return(

<section className="
relative
bg-[#050816]
py-20

sm:py-24
">


<div className="
mx-auto
max-w-7xl
px-5

sm:px-6
lg:px-8
">


<motion.div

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

className="
mx-auto
max-w-3xl
text-center
"

>


<p className="
text-sm
uppercase
tracking-[4px]
text-amber-300
">

Simple Process

</p>



<h2 className="
mt-5
text-3xl
font-bold
text-white

sm:text-4xl
md:text-5xl
">

How We

<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

Support You

</span>

</h2>



<p className="
mt-5
text-gray-400
">

From your first message to your
spiritual journey, DevYatra stays
connected at every step.

</p>


</motion.div>







<div className="
relative
mt-14
grid
grid-cols-1
gap-6

md:grid-cols-2

lg:grid-cols-4
">


{/* Connecting Line */}

<div className="
absolute
left-0
right-0
top-10
hidden
h-px
bg-white/10

lg:block
"/>



{
steps.map((step,index)=>{


const Icon=step.icon;


return(

<motion.div

key={step.number}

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

transition={{
delay:index*.15
}}

className="
relative
rounded-3xl
border
border-white/10
bg-white/5
p-6
text-center
backdrop-blur-xl
"

>


<div className="
relative
mx-auto
flex
h-20
w-20
items-center
justify-center
rounded-full
bg-gradient-to-br
from-amber-400
to-orange-500
">


<Icon

size={32}

className="text-black"

/>


</div>




<div className="
mt-5
text-sm
font-bold
text-amber-300
">

STEP {step.number}

</div>



<h3 className="
mt-2
text-xl
font-semibold
text-white
">

{step.title}

</h3>



<p className="
mt-3
text-sm
leading-6
text-gray-400
">

{step.description}

</p>



</motion.div>


)

})

}



</div>



</div>


</section>

)

}



export default SupportProcess;