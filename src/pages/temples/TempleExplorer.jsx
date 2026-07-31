import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  Filter,
} from "lucide-react";

import { Link } from "react-router-dom";

import  temples  from "../../data/temples";


const TempleExplorer = () => {


const [search, setSearch] = useState("");
const [state, setState] = useState("All");
const [deity, setDeity] = useState("All");
const [category, setCategory] = useState("All");



const states = [
 "All",
 ...new Set(temples.map(item=>item.state))
];


const deities = [
 "All",
 ...new Set(temples.map(item=>item.deity))
];


const categories = [
 "All",
 ...new Set(temples.map(item=>item.category))
];



const filteredTemples = temples.filter((temple)=>{


return (

temple.name
.toLowerCase()
.includes(search.toLowerCase())

&&

(state==="All" || temple.state===state)

&&

(deity==="All" || temple.deity===deity)

&&

(category==="All" || temple.category===category)

);


});




return (

<section
className="
relative
py-20
md:py-28
bg-[#050816]
overflow-hidden
"
>


{/* background glow */}

<div
className="
absolute
top-0
left-1/2
-translate-x-1/2
w-[350px]
h-[350px]
md:w-[600px]
md:h-[600px]
bg-yellow-500/10
blur-[150px]
rounded-full
"
/>



<div
className="
max-w-7xl
mx-auto
px-5
sm:px-8
relative
z-10
"
>


{/* heading */}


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
text-center
mb-12
"

>


<div
className="
inline-flex
items-center
gap-2
px-4
py-2
rounded-full
bg-yellow-400/10
border
border-yellow-400/20
text-yellow-400
text-sm
mb-5
"
>

<Sparkles size={16}/>

Sacred Discovery

</div>



<h2
className="
text-4xl
sm:text-5xl
md:text-6xl
font-serif
font-bold
bg-gradient-to-r
from-yellow-300
via-orange-400
to-yellow-600
text-transparent
bg-clip-text
"
>

Explore Divine Temples

</h2>



<p
className="
mt-4
text-gray-400
max-w-2xl
mx-auto
text-base
md:text-lg
"
>

Discover India's ancient temples,
spiritual destinations and sacred heritage.

</p>



</motion.div>





{/* Search Panel */}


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
rounded-3xl
p-5
md:p-8
bg-white/5
border
border-white/10
backdrop-blur-xl
shadow-2xl
mb-12
"

>


<div
className="
flex
items-center
gap-2
text-yellow-400
mb-5
font-semibold
"
>

<Filter size={18}/>

Find Your Temple

</div>




{/* Search */}

<div
className="
relative
mb-5
"
>

<Search

className="
absolute
left-4
top-1/2
-translate-y-1/2
text-yellow-400
"

/>


<input

value={search}

onChange={(e)=>setSearch(e.target.value)}

placeholder="Search sacred temple..."

className="
w-full
rounded-2xl
bg-black/30
border
border-white/10
py-4
pl-12
pr-5
text-white
placeholder:text-gray-500
outline-none
focus:border-yellow-400
transition
"

/>


</div>




<div
className="
grid
grid-cols-1
sm:grid-cols-3
gap-4
"
>


<select

value={state}

onChange={(e)=>setState(e.target.value)}

className="
rounded-xl
bg-black/30
border
border-white/10
px-4
py-3
text-gray-300
outline-none
"

>

{
states.map(item=>

<option key={item}>
{item}
</option>

)
}

</select>



<select

value={deity}

onChange={(e)=>setDeity(e.target.value)}

className="
rounded-xl
bg-black/30
border
border-white/10
px-4
py-3
text-gray-300
outline-none
"

>

{
deities.map(item=>

<option key={item}>
{item}
</option>

)
}

</select>




<select

value={category}

onChange={(e)=>setCategory(e.target.value)}

className="
rounded-xl
bg-black/30
border
border-white/10
px-4
py-3
text-gray-300
outline-none
"

>

{
categories.map(item=>

<option key={item}>
{item}
</option>

)
}

</select>



</div>


</motion.div>






{/* cards */}


{
filteredTemples.length > 0 ?


<div
className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-7
"
>


{

filteredTemples.map((temple,index)=>(


<motion.div


key={temple.id}


initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:index*.07
}}


whileHover={{
y:-10
}}


className="
group
relative
overflow-hidden
rounded-3xl
bg-white/5
border
border-white/10
hover:border-yellow-400/50
transition
"


>


<div
className="
h-[330px]
relative
overflow-hidden
"
>


<img

src={temple.image}

alt={temple.name}

className="
w-full
h-full
object-cover
group-hover:scale-110
transition
duration-700
"
/>


<div
className="
absolute
inset-0
bg-gradient-to-t
from-black
via-black/30
to-transparent
"
/>


</div>




<div
className="
absolute
bottom-0
p-6
"
>


<h3
className="
text-2xl
font-serif
font-bold
text-white
"
>

{temple.name}

</h3>



<div
className="
flex
gap-2
items-center
text-gray-300
mt-2
text-sm
"
>

<MapPin
size={15}
className="text-yellow-400"
/>

{temple.location}

</div>




<Link

to={`/temples/${temple.slug}`}



className="
mt-4
flex
items-center
gap-2
text-yellow-400
font-semibold
"
>

Explore

<ArrowRight size={17}/>

</Link>


</div>


</motion.div>


))

}


</div>


:


<div
className="
text-center
py-16
text-gray-400
"
>

No temples found 🙏

</div>


}




</div>


</section>


)

}


export default TempleExplorer;