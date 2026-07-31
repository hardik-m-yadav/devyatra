import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import temples from "../../data/temples";


function StateTempleExplorer() {


const states = useMemo(()=>{


const grouped = {};


temples.forEach((temple)=>{


if(!grouped[temple.state]){

grouped[temple.state]=[];

}


grouped[temple.state].push(temple);


});


return Object.keys(grouped).map((state)=>({

state,

temples: grouped[state],

image: grouped[state][0]?.image,


tagline:
`${state} - Sacred Heritage of Bharat`


}));


},[]);




const [active,setActive]=useState(0);



const selected = states[active];




return (

<section

className="
relative
py-24
bg-[#050816]
overflow-hidden
"


>



{/* Glow */}

<div

className="
absolute
top-20
left-1/2
-translate-x-1/2
w-[400px]
h-[400px]
bg-amber-400/10
rounded-full
blur-[120px]
"

/>





<div

className="
relative
max-w-7xl
mx-auto
px-5
sm:px-8
"

>




{/* Heading */}

<div

className="
text-center
mb-14
"

>


<p

className="
text-amber-400
uppercase
tracking-[0.3em]
text-xs
sm:text-sm
"

>

Explore Bharat

</p>



<h2

className="
text-3xl
sm:text-4xl
lg:text-5xl
font-bold
text-white
mt-4
"

>

Temples Across States

</h2>



<p

className="
text-slate-300
mt-5
max-w-2xl
mx-auto
text-sm
sm:text-base
"

>

Explore ancient temples and spiritual destinations from every region of India.

</p>



</div>






<div

className="
grid
grid-cols-1
lg:grid-cols-2
gap-8
lg:gap-12
items-center
"

>




{/* Image */}

<motion.div


key={selected.state}


initial={{

opacity:0,
scale:.95

}}


animate={{

opacity:1,
scale:1

}}


transition={{

duration:.5

}}


className="
relative
overflow-hidden
rounded-[2rem]
border
border-amber-400/20
"


>



<img


src={selected.image}


alt={selected.state}


className="
w-full
h-[320px]
sm:h-[420px]
lg:h-[520px]
object-cover
"

/>




<div

className="
absolute
inset-0
bg-gradient-to-t
from-[#050816]
via-transparent
"

></div>





<div

className="
absolute
bottom-6
left-6
right-6
"

>



<div

className="
flex
items-center
gap-2
text-amber-400
text-sm
"

>

<MapPin size={18}/>

{selected.state}

</div>




<h3

className="
text-2xl
sm:text-3xl
font-bold
text-white
mt-3
"

>

{selected.tagline}

</h3>



</div>



</motion.div>









{/* Explorer */}


<div>


<h3

className="
text-xl
sm:text-2xl
font-bold
text-white
mb-5
"

>

Select State

</h3>





{/* States */}

<div

className="
flex
gap-3
overflow-x-auto
pb-3
lg:flex-wrap
scrollbar-hide
"

>


{

states.map((item,index)=>(


<button


key={item.state}


onClick={()=>setActive(index)}



className={`

whitespace-nowrap
px-5
py-3
rounded-full
border
text-sm
transition


${

active===index

?

"bg-amber-400 text-black border-amber-400"

:

"bg-white/5 text-slate-300 border-white/10 hover:border-amber-400"

}

`}


>


{item.state}


</button>


))

}



</div>







<div

className="
mt-8

"

>



<p

className="
text-amber-400
font-semibold
mb-4
"

>

Famous Temples

</p>





<div

className="
space-y-4

"

>


{


selected.temples.map((temple,index)=>(


<Link


key={temple.slug}


to={`/temples/${temple.slug}`}



>



<motion.div


initial={{

opacity:0,
x:30

}}


animate={{

opacity:1,
x:0

}}


transition={{

delay:index*0.08

}}



whileHover={{

x:8

}}



className="
flex
items-center
justify-between
gap-4
bg-white/5
border
border-white/10
rounded-xl
p-4
sm:p-5
text-white
hover:bg-amber-400/10
hover:border-amber-400/40
transition
cursor-pointer
"

>



<span

className="
text-sm
sm:text-base
"

>

{temple.name}

</span>



<ArrowRight

size={18}

className="
text-amber-400
flex-shrink-0
"

/>



</motion.div>


</Link>



))


}




</div>



</div>



</div>





</div>



</div>



</section>


)

}


export default StateTempleExplorer;