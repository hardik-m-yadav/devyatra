import { motion } from "framer-motion";
import { Link } from "react-router-dom";


const FestivalHero = () => {


const floatingItems=[
{
text:"🪔 Diwali",
position:"top-32 left-10"
},
{
text:"🌈 Holi",
position:"top-52 right-16"
},
{
text:"🙏 Ganesh Chaturthi",
position:"bottom-40 left-20"
},
{
text:"🌺 Durga Puja",
position:"bottom-32 right-24"
}
];


return (

<section className="
relative
min-h-screen
overflow-hidden
bg-[#050816]
flex
items-center
py-28
">


{/* Background */}

<div
className="
absolute
inset-0
bg-cover
bg-center
scale-110
"
style={{

backgroundImage:

"url(https://images.unsplash.com/photo-1548013146-72479768bada?w=1800)"

}}

/>



{/* Dark cinematic layer */}

<div className="
absolute
inset-0
bg-gradient-to-b
from-black/40
via-[#050816]/70
to-[#050816]
"/>




{/* Golden lights */}

<div className="
absolute
top-20
left-1/2
-translate-x-1/2
w-[500px]
h-[500px]
bg-amber-400/20
blur-[160px]
rounded-full
"/>




{/* Floating Festival Pills */}

{

floatingItems.map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
scale:0
}}

animate={{
opacity:1,
scale:1
}}

transition={{
delay:index*0.3
}}

className={`
absolute
hidden
lg:block
${item.position}
px-5
py-3
rounded-full
bg-white/10
backdrop-blur-xl
border
border-amber-400/30
text-amber-200
shadow-xl
`}
>


{item.text}


</motion.div>


))

}



<div className="
relative
z-10
max-w-6xl
mx-auto
px-6
text-center
text-white
">



<motion.p

initial={{
opacity:0,
y:-20
}}

animate={{
opacity:1,
y:0
}}

className="
text-amber-400
tracking-[0.4em]
uppercase
text-sm
mb-6
"

>

भारत की संस्कृति • आस्था • परंपरा

</motion.p>




<motion.h1

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:1
}}

className="
font-serif
font-bold
text-5xl
md:text-7xl
leading-tight
"

>

Explore India's

<br/>

<span className="
text-transparent
bg-clip-text
bg-gradient-to-r
from-yellow-300
via-amber-400
to-orange-500
">

Divine Festivals

</span>


</motion.h1>





<motion.p

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:.4
}}

className="
mt-8
text-lg
md:text-xl
max-w-3xl
mx-auto
text-gray-200
"

>

Experience thousands of years of traditions,
rituals, mythology and celebrations from every
corner of India.

</motion.p>





<div className="
flex
flex-wrap
justify-center
gap-5
mt-10
">


<Link

to="/festival-explore"

className="
px-8
py-4
rounded-full
bg-gradient-to-r
from-amber-400
to-orange-500
text-black
font-bold
shadow-lg
hover:scale-105
transition
"

>

Explore Festivals

</Link>



<Link

to="/festival-calendar"

className="
px-8
py-4
rounded-full
border
border-amber-400
text-amber-300
hover:bg-amber-400
hover:text-black
transition
"

>

Festival Calendar

</Link>


</div>





{/* Mini Stats */}

<div className="
mt-16
grid
grid-cols-3
gap-8
max-w-xl
mx-auto
">


<div>

<h3 className="
text-3xl
font-bold
text-amber-400
">

500+

</h3>

<p>
Festivals
</p>

</div>



<div>

<h3 className="
text-3xl
font-bold
text-amber-400
">

28

</h3>

<p>
States
</p>

</div>



<div>

<h3 className="
text-3xl
font-bold
text-amber-400
">

365

</h3>

<p>
Days
</p>

</div>


</div>



</div>



{/* Scroll */}

<motion.div

animate={{
y:[0,10,0]
}}

transition={{
repeat:Infinity,
duration:1.5
}}

className="
absolute
bottom-8
left-1/2
text-amber-400
"

>

↓


</motion.div>



</section>

)

}


export default FestivalHero;