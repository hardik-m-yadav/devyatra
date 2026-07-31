import { motion } from "framer-motion";
import { useState } from "react";


const architectures = [
  {
    id:1,

    name:"Dravidian Architecture",

    period:"South India",

    description:
    "Known for massive gopurams, detailed sculptures and grand temple complexes.",

    examples:[
      "Meenakshi Amman Temple",
      "Brihadeeswarar Temple",
      "Ramanathaswamy Temple"
    ],

    image:
    "https://images.unsplash.com/photo-1609920658906-8223bd289001"
  },


  {
    id:2,

    name:"Nagara Architecture",

    period:"North India",

    description:
    "Famous for curved shikhara towers and intricate stone carvings.",

    examples:[
      "Khajuraho Temples",
      "Kashi Vishwanath",
      "Somnath Temple"
    ],

    image:
    "https://images.unsplash.com/photo-1597149302108-6d7e7d4c3f91"
  },


  {
    id:3,

    name:"Kalinga Architecture",

    period:"Eastern India",

    description:
    "Recognized by towering deuls, beautiful carvings and sacred temple geometry.",

    examples:[
      "Jagannath Temple",
      "Lingaraj Temple",
      "Konark Sun Temple"
    ],

    image:
    "https://images.unsplash.com/photo-1600100397608-3c2c7d7f5b6d"
  },


  {
    id:4,

    name:"Rock Cut Heritage",

    period:"Ancient India",

    description:
    "Temples carved directly from mountains showcasing extraordinary engineering.",

    examples:[
      "Kailasa Temple",
      "Ellora Caves",
      "Ajanta Caves"
    ],

    image:
    "https://images.unsplash.com/photo-1626189022575-6a7e1c1f7f2d"
  }

];



function TempleArchitecture(){


const [active,setActive]=useState(0);


const data=architectures[active];


return(

<section
className="
relative
py-24
bg-[#050816]
overflow-hidden
"
>


<div
className="
absolute
w-[400px]
h-[400px]
bg-yellow-400/10
blur-[120px]
rounded-full
top-20
left-1/2
-translate-x-1/2
"
/>



<div
className="
relative
max-w-7xl
mx-auto
px-6
"
>



{/* Heading */}

<div className="text-center mb-16">


<p
className="
text-amber-400
tracking-[0.3em]
uppercase
text-sm
"
>

Heritage & Design

</p>


<h2
className="
text-4xl
md:text-5xl
font-bold
text-white
mt-4
"
>

Architectural Wonders of Bharat

</h2>


<p
className="
text-slate-300
mt-5
max-w-2xl
mx-auto
"
>

Explore thousands of years of Indian temple architecture and craftsmanship.

</p>


</div>




<div
className="
grid
lg:grid-cols-2
gap-12
items-center
"
>


{/* Image */}

<motion.div

key={data.image}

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
rounded-[2rem]
overflow-hidden
border
border-amber-400/20
"

>


<img

src={data.image}

alt={data.name}

className="
w-full
h-[500px]
object-cover
"

/>


<div
className="
absolute
bottom-0
p-8
w-full
bg-gradient-to-t
from-black
"
>

<h3
className="
text-3xl
font-bold
text-white
"
>

{data.name}

</h3>


<p
className="
text-amber-400
mt-2
"
>

{data.period}

</p>


</div>


</motion.div>





{/* Controls */}

<div>


<div
className="
space-y-4
"
>

{
architectures.map((item,index)=>(


<button

key={item.id}

onMouseEnter={()=>setActive(index)}

className={`
w-full
text-left
p-5
rounded-2xl
border
transition

${
active===index

?

"bg-amber-400/10 border-amber-400 text-white"

:

"bg-white/5 border-white/10 text-slate-300"

}

`}

>


<h3
className="
font-bold
text-xl
"
>

{item.name}

</h3>


<p
className="
text-sm
mt-2
"
>

{item.description}

</p>


</button>


))

}

</div>



<div
className="
mt-8
p-6
rounded-2xl
bg-white/5
border
border-amber-400/20
"
>

<p className="text-amber-400 font-semibold">
Famous Examples
</p>


<div className="flex flex-wrap gap-3 mt-4">

{
data.examples.map(example=>(

<span
key={example}
className="
px-4
py-2
rounded-full
bg-amber-400/10
text-amber-300
text-sm
"
>

{example}

</span>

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


export default TempleArchitecture;