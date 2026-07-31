import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Sparkles,
  ChevronDown,
  ArrowRight
} from "lucide-react";

import { useState } from "react";
import { spiritualDestinations } from "../../data/destinations";

import { useNavigate } from "react-router-dom";


const categories = [
  "All",
  "Temples",
  "Heritage",
  "Pilgrimage",
  "Hidden Gems"
];


// const states = [
//   "All States",
//   "Maharashtra",
//   "Uttar Pradesh",
//   "Uttarakhand",
//   "Karnataka",
//   "Odisha",
//   "Andhra Pradesh",
//   "Tripura",
//   "Madhya Pradesh"
// ];



const states = [
  "All States",

  // North India
  "Jammu & Kashmir",
  "Ladakh",
  "Himachal Pradesh",
  "Punjab",
  "Haryana",
  "Uttarakhand",
  "Uttar Pradesh",
  "Rajasthan",

  // West India
  "Gujarat",
  "Maharashtra",
  "Goa",

  // Central India
  "Madhya Pradesh",
  "Chhattisgarh",

  // East India
  "Bihar",
  "Jharkhand",
  "Odisha",
  "West Bengal",

  // South India
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Kerala",
  "Tamil Nadu",

  // Northeast India
  "Assam",
  "Arunachal Pradesh",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Sikkim",
  "Tripura",

  // Union Territories
  "Andaman & Nicobar Islands",
  "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu",
  "Delhi",
  "Lakshadweep",
  "Puducherry"
];


export default function DestinationExplorer(){


    const navigate = useNavigate();


const [search,setSearch] = useState("");

const [selectedState,setSelectedState] = useState("All States");

const [selectedCategory,setSelectedCategory] = useState("All");



const filteredDestinations = spiritualDestinations.filter((place)=>{


const searchMatch =

place.title.toLowerCase()
.includes(search.toLowerCase())

||

place.places.toLowerCase()
.includes(search.toLowerCase())

||

place.description.toLowerCase()
.includes(search.toLowerCase());



const stateMatch =

selectedState==="All States"

?

true

:

place.places.includes(selectedState);



const categoryMatch =

selectedCategory==="All"

?

true

:

place.category.includes(selectedCategory);



return (

searchMatch &&
stateMatch &&
categoryMatch

);


});





return (

<section

className="
relative
py-24
bg-[#061326]
overflow-hidden
"


>


{/* GLOW */}

<div className="
absolute
top-20
right-[-150px]
w-[400px]
h-[400px]
rounded-full
bg-[#D4AF37]/20
blur-[120px]
"/>



<div className="
absolute
bottom-0
left-[-150px]
w-[350px]
h-[350px]
rounded-full
bg-blue-500/20
blur-[120px]
"/>



<div className="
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

initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

className="
text-center
max-w-3xl
mx-auto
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
border-[#D4AF37]/30
text-[#D4AF37]
"

>

<Sparkles size={16}/>

Explore Sacred Bharat

</div>



<h2 className="
mt-6
text-4xl
sm:text-5xl
md:text-6xl
font-serif
font-bold
text-white
">

Find Your

<span className="
block
text-transparent
bg-gradient-to-r
from-[#F8E7A1]
via-[#D4AF37]
to-[#9A6B00]
bg-clip-text
">

Spiritual Destination

</span>


</h2>


<p className="
mt-5
text-white/70
">

Discover temples, heritage places and hidden gems across India.

</p>


</motion.div>





{/* SEARCH PANEL */}


<div className="
mt-14
rounded-3xl
bg-white/10
border
border-white/10
backdrop-blur-xl
p-5
sm:p-8
">


<div className="
flex
flex-col
lg:flex-row
gap-4
">


<div className="
flex
items-center
gap-3
flex-1
bg-black/20
rounded-2xl
px-5
border
border-white/10
">


<Search className="text-[#D4AF37]"/>


<input

value={search}

onChange={(e)=>setSearch(e.target.value)}

placeholder="
Search temple, city, state...
"

className="
w-full
py-4
bg-transparent
outline-none
text-white
placeholder:text-white/40
"

/>


</div>




{/* STATE DROPDOWN */}

<div className="
relative
">


<select

value={selectedState}

onChange={(e)=>setSelectedState(e.target.value)}

className="
appearance-none
w-full
lg:w-64
px-5
py-4
rounded-2xl
bg-black/20
border
border-white/10
text-white
outline-none
"

>


{

states.map((state)=>(

<option

key={state}

value={state}

className="bg-[#061326]"

>

{state}

</option>

))

}


</select>


<ChevronDown

className="
absolute
right-4
top-1/2
-translate-y-1/2
text-[#D4AF37]
pointer-events-none
"

/>


</div>


</div>




{/* CATEGORY */}

<div className="mt-8">


<div className="
flex
items-center
gap-2
text-white
mb-4
">

<SlidersHorizontal

size={18}

className="text-[#D4AF37]"

/>

Categories

</div>



<div className="
flex
flex-wrap
gap-3
">


{

categories.map((cat)=>(


<button

key={cat}

onClick={()=>setSelectedCategory(cat)}

className={

`
px-5
py-2.5
rounded-full
border
transition

${

selectedCategory===cat

?

"bg-[#D4AF37] text-[#061326] border-[#D4AF37]"

:

"bg-white/10 text-white border-white/10"

}

`

}

>

{cat}

</button>


))

}


</div>


</div>



</div>







{/* RESULTS */}

<div className="mt-16">


<div className="
flex
justify-between
items-center
mb-8
">


<h3 className="
text-3xl
font-serif
font-bold
text-white
">

Sacred Places

</h3>



<span className="
text-[#D4AF37]
">

{filteredDestinations.length} Results

</span>


</div>





<div className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-6
">


{

filteredDestinations.map((place,index)=>(


<motion.div

key={place.id}

onClick={()=>navigate(`/destinations/${place.slug}`)}


initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

transition={{
delay:index*0.1
}}

whileHover={{
y:-8
}}

className="
overflow-hidden
rounded-3xl
bg-white/10
border
border-white/10
backdrop-blur-xl
"


>


<img

src={place.image}

alt={place.title}

className="
w-full
h-56
object-cover
"

/>



<div className="p-5">


<div className="
text-xs
text-[#D4AF37]
flex
gap-2
">

<MapPin size={14}/>

{place.places}

</div>



<h4 className="
mt-3
text-xl
font-serif
font-bold
text-white
">

{place.title}

</h4>



<p className="
mt-3
text-sm
text-white/60
">

{place.description}

</p>



<div className="
mt-4
text-xs
text-[#D4AF37]
">

{place.category}

</div>


</div>


</motion.div>


))

}


</div>


</div>


</div>

</section>


)

}



