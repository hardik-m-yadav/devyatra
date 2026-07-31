import { useState } from "react";
import { motion } from "framer-motion";
import { festivals } from "../../data/festivals";
import { Link } from "react-router-dom";


const months = [
"January",
"February",
"March",
"April",
"May",
"June",
"July",
"August",
"September",
"October",
"November",
"December"
];


const FestivalCalendar =()=>{


const [activeMonth,setActiveMonth]=useState("March");



const filteredFestivals = festivals.filter((festival)=>{


if(activeMonth==="All")
return true;


return festival.month
?.toLowerCase()
.includes(activeMonth.toLowerCase());


});




return (

<section className="
py-24
bg-[#070b1d]
relative
overflow-hidden
">


{/* glow */}

<div className="
absolute
right-0
top-20
w-[400px]
h-[400px]
bg-orange-500/10
blur-[120px]
rounded-full
"/>



<div className="
max-w-7xl
mx-auto
px-6
relative
">


{/* Header */}

<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

className="
text-center
mb-14
"

>


<p className="
text-amber-400
tracking-[0.3em]
uppercase
text-sm
">

Sacred Calendar

</p>


<h2 className="
text-white
font-serif
text-4xl
md:text-6xl
font-bold
mt-3
">

Festival Calendar

<span className="
text-amber-400
">

 2026

</span>


</h2>


<p className="
text-gray-400
mt-4
">

Discover festivals celebrated across India throughout the year.

</p>


</motion.div>





{/* Month Selector */}


<div className="
flex
gap-3
overflow-x-auto
pb-5
mb-10
">


{

months.map(month=>(


<button

key={month}

onClick={()=>setActiveMonth(month)}

className={`
px-4
py-3
rounded-full
whitespace-nowrap
border
transition

${activeMonth===month

?
"bg-amber-400 text-black border-amber-400"

:

"bg-white/5 text-gray-300 border-white/10 hover:border-amber-400"

}

`}

>

{month}

</button>


))


}


</div>





{/* Festival Cards */}



<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
">


{


filteredFestivals.map((festival,index)=>(


<motion.div

key={festival.id}

initial={{
opacity:0,
scale:.95
}}

whileInView={{
opacity:1,
scale:1
}}

transition={{
delay:index*.08
}}

viewport={{
once:true
}}

className="
bg-white/5
border
border-white/10
rounded-3xl
overflow-hidden
backdrop-blur-xl
hover:border-amber-400/50
transition
"

>


<img

src={festival.image}

className="
h-56
w-full
object-cover
"

/>



<div className="
p-6
">


<div className="
flex
justify-between
items-center
">


<span className="
text-amber-400
text-sm
">

{festival.month}

</span>


<span className="
text-xs
text-gray-400
">

{festival.category}

</span>


</div>



<h3 className="
text-white
font-serif
text-2xl
font-bold
mt-3
">

{festival.title}

</h3>



<p className="
text-gray-400
mt-3
line-clamp-2
">

{festival.description}

</p>



<Link

to={`/festival/${festival.slug}`}

className="
mt-5
inline-block
text-amber-400
hover:text-orange-400
"

>

View Festival →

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


export default FestivalCalendar;    