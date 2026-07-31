import React from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Sparkles, ArrowRight } from "lucide-react";


const TempleHero = () => {


const stats = [
    {
        icon:"🛕",
        number:"5000+",
        title:"Temples"
    },
    {
        icon:"📍",
        number:"28",
        title:"States"
    },
    {
        icon:"🙏",
        number:"200+",
        title:"Pilgrimages"
    },
    {
        icon:"🏛",
        number:"2000+",
        title:"Years Heritage"
    }
];



return (

<section className="
relative
min-h-screen
overflow-hidden
flex
items-center
bg-[#050816]
text-white
">


{/* Background Image */}

<div
className="
absolute
inset-0
bg-cover
bg-center
scale-110
animate-pulse
"
style={{
backgroundImage:
"url('https://images.unsplash.com/photo-1582510003544-4d00b7f74220')"
}}
/>



{/* Overlay */}

<div className="
absolute
inset-0
bg-black/70
"/>


<div className="
absolute
top-0
left-0
w-[500px]
h-[500px]
bg-yellow-500/20
blur-[140px]
rounded-full
"/>


<div className="
absolute
bottom-0
right-0
w-[400px]
h-[400px]
bg-orange-500/20
blur-[140px]
rounded-full
"/>




{/* Content */}

<div className="
relative
z-10
max-w-7xl
mx-auto
px-6
py-28
w-full
">



<div className="
grid
lg:grid-cols-2
gap-12
items-center
">





{/* Left Content */}

<motion.div

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}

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
border-yellow-400/30
backdrop-blur-xl
text-yellow-400
mb-8
">

<Sparkles size={18}/>

Explore Sacred Bharat

</div>





<h1 className="
text-5xl
md:text-7xl
font-serif
font-bold
leading-tight
">

Discover India's

<span className="
block
bg-gradient-to-r
from-yellow-300
via-orange-400
to-yellow-600
text-transparent
bg-clip-text
">

Sacred Temples

</span>

</h1>




<p className="
mt-6
text-gray-300
text-lg
max-w-xl
leading-relaxed
">

Journey through India's most divine temples,
ancient architecture and spiritual destinations.
Discover history, rituals and pilgrimage routes.

</p>






{/* Search */}

<div className="
mt-10
bg-white/10
border
border-white/20
backdrop-blur-xl
rounded-3xl
p-3
flex
flex-col
md:flex-row
gap-3
">


<div className="
flex
items-center
gap-3
flex-1
bg-black/30
rounded-2xl
px-5
py-4
">

<Search
className="text-yellow-400"
/>

<input

placeholder="Search temples..."

className="
bg-transparent
outline-none
w-full
text-white
placeholder:text-gray-400
"

/>

</div>



<button
className="
px-8
py-4
rounded-2xl
bg-gradient-to-r
from-yellow-400
to-orange-500
text-black
font-semibold
flex
items-center
justify-center
gap-2
hover:scale-105
transition
"
>

Explore

<ArrowRight size={18}/>

</button>



</div>





{/* Buttons */}

<div className="
mt-8
flex
flex-wrap
gap-4
">


<button
className="
px-7
py-3
rounded-full
bg-gradient-to-r
from-yellow-400
to-orange-500
text-black
font-semibold
hover:-translate-y-1
transition
"
>

Explore Temples

</button>



<button
className="
px-7
py-3
rounded-full
bg-white/10
border
border-white/20
backdrop-blur-xl
hover:bg-white/20
transition
"
>

Plan Journey

</button>



</div>



</motion.div>







{/* Right Side */}

<motion.div

initial={{
opacity:0,
scale:0.8
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:1
}}

className="
relative
hidden
lg:block
"

>




<img

src="https://images.unsplash.com/photo-1605640840605-14ac1855827b"

className="
rounded-[40px]
w-full
h-[550px]
object-cover
border
border-white/20
shadow-2xl
"

/>





{/* Floating Card 1 */}

<motion.div

animate={{
y:[0,-15,0]
}}

transition={{
repeat:Infinity,
duration:4
}}

className="
absolute
top-10
-left-10
bg-white/10
backdrop-blur-xl
border
border-yellow-400/30
rounded-3xl
p-6
"

>


<p className="
text-yellow-400
text-sm
">

⭐ Featured

</p>


<h3 className="
text-xl
font-semibold
mt-2
">

Kedarnath Temple

</h3>


<p className="
text-gray-300
text-sm
flex
items-center
gap-1
mt-2
">

<MapPin size={15}/>

Uttarakhand

</p>


</motion.div>






{/* Floating Card 2 */}

<motion.div

animate={{
y:[0,20,0]
}}

transition={{
repeat:Infinity,
duration:5
}}

className="
absolute
bottom-10
-right-10
bg-black/40
backdrop-blur-xl
border
border-orange-400/30
rounded-3xl
p-6
"

>


<p className="
text-orange-400
">

🪔 Highlight

</p>


<h3 className="
text-xl
font-semibold
mt-2
">

Jagannath Temple

</h3>


<p className="
text-gray-400
text-sm
mt-2
">

Odisha

</p>


</motion.div>



</motion.div>



</div>






{/* Stats */}

<div className="
mt-20
grid
grid-cols-2
md:grid-cols-4
gap-5
">


{

stats.map((item,index)=>(


<motion.div

key={index}

whileHover={{
y:-8,
scale:1.03
}}

className="
bg-white/10
border
border-white/10
backdrop-blur-xl
rounded-3xl
p-5
text-center
"

>


<div className="
text-3xl
">

{item.icon}

</div>


<h3 className="
text-2xl
font-bold
text-yellow-400
mt-3
">

{item.number}

</h3>


<p className="
text-gray-400
text-sm
">

{item.title}

</p>


</motion.div>


))

}


</div>




</div>


</section>

)

}


export default TempleHero;