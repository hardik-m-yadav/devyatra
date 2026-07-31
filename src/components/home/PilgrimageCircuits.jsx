import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";


const circuits = [

{
title:"Char Dham Yatra",
subtitle:"The Four Sacred Abodes",
places:"Badrinath • Dwarka • Puri • Rameshwaram",
duration:"15-20 Days",
description:
"A spiritual journey covering the four directions of India and some of the most sacred pilgrimage sites.",
image:
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdkordb4-PB-fgNXjxx81jZdekhai0BZnScfrCxeGVVg&s=10"
},

{
title:"12 Jyotirlingas",
subtitle:"Sacred Shiva Temples",
places:"Somnath • Kashi • Kedarnath • Mahakaleshwar",
duration:"30+ Days",
description:
"Visit the twelve divine manifestations of Lord Shiva spread across Bharat.",
image:
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDZWZIVhqlaAfN0ILMvq788kYHpaC2n3CThAv8NfcZDA&s=10"
},

{
title:"51 Shakti Peethas",
subtitle:"Divine Goddess Circuit",
places:"Assam • Bengal • Himachal • Gujarat",
duration:"45+ Days",
description:
"A sacred path dedicated to Goddess Shakti and ancient spiritual traditions.",
image:
"https://plus.unsplash.com/premium_photo-1678596485942-4635ea4b0ff4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGV2aXxlbnwwfHwwfHx8MA%3D%3D"
},

{
title:"Ramayana Circuit",
subtitle:"Following Lord Ram's Journey",
places:"Ayodhya • Chitrakoot • Nashik • Lanka",
duration:"20+ Days",
description:
"Explore the legendary locations connected with the Ramayana.",
image:
"https://images.unsplash.com/photo-1706169599121-4182eb12fbef?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFtfGVufDB8fDB8fHww"
},

{
title:"Krishna Circuit",
subtitle:"The Land Of Krishna",
places:"Mathura • Vrindavan • Dwarka",
duration:"10+ Days",
description:
"Experience the divine places associated with Lord Krishna's life.",
image:
"https://images.unsplash.com/photo-1641730259879-ad98e7db7bcb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a3Jpc2huYXxlbnwwfHwwfHx8MA%3D%3D"
},

{
title:"Buddhist Circuit",
subtitle:"Path Of Enlightenment",
places:"Bodh Gaya • Sarnath • Kushinagar",
duration:"12+ Days",
description:
"Discover India's ancient Buddhist heritage and peaceful monasteries.",
image:
"https://images.unsplash.com/photo-1554020632-57ebe4b1933f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJ1ZGRoYXxlbnwwfHwwfHx8MA%3D%3D"
}

];


const PilgrimageCircuits =()=>{


return (

<section

className="
relative
py-28
bg-[#071A33]
overflow-hidden
"

>


<div

className="
absolute
top-20
right-0
w-[500px]
h-[400px]
bg-[#D4AF37]/10
blur-[140px]
rounded-full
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
mb-20
"

>


<p

className="
uppercase
tracking-[6px]
text-[#D4AF37]
text-sm
mb-5
"

>

Sacred Journeys

</p>



<h2

className="
text-3xl
md:text-6xl
font-serif
font-bold
text-[#FFF8E7]
"

>

Pilgrimage

<span className="
text-[#D4AF37]
text-3xl
md:text-6xl
">

 Circuit Of Bharat

</span>

</h2>



<p

className="
mt-6
max-w-3xl
mx-auto
text-[#B8C7DD]
text-lg
"

>

Follow the ancient paths of devotion,
history and spirituality across India.

</p>


</motion.div>



<div

className="
grid
grid-cols-1
md:grid-cols-2
lg:grid-cols-3
gap-8
"

>


{circuits.map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
y:60
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
delay:index*0.1
}}

whileHover={{
y:-12
}}

className="
group
relative
h-[460px]
rounded-3xl
overflow-hidden
border
border-[#D4AF37]/30
shadow-xl
"

>


<img

src={item.image}

alt={item.title}

className="
absolute
inset-0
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
from-[#050B18]
via-[#050B18]/60
to-transparent
"

/>


<div

className="
relative
h-full
p-8
flex
flex-col
justify-end
text-white
"

>


<div className="
flex
gap-3
mb-5
flex-wrap
">


<div className="
flex
items-center
gap-2
px-4
py-2
rounded-full
bg-white/10
backdrop-blur-md
text-sm
border
border-white/20
">

<Clock size={15}/>

{item.duration}

</div>


</div>


<h3
className="
text-3xl
font-serif
font-bold
text-[#FFF8E7]
"
>

{item.title}

</h3>


<p

className="
mt-2
text-[#D4AF37]
text-sm
font-medium
"

>

{item.subtitle}

</p>



<div

className="
flex
items-center
gap-2
mt-4
text-white/70
text-sm
"

>

<MapPin size={15}/>

{item.places}

</div>



<p

className="
mt-4
text-white/75
text-sm
leading-6
"

>

{item.description}

</p>



<motion.button

whileHover={{
scale:1.05
}}

className="
mt-6
flex
items-center
gap-3
w-fit
px-6
py-3
rounded-full
bg-[#D4AF37]
text-[#071A33]
font-semibold
text-sm
"

>

    <Link to="destinations">
    Explore Journey
    </Link>



<ArrowRight size={17}/>

</motion.button>


</div>


</motion.div>


))}


</div>


</div>


</section>


)

}


export default PilgrimageCircuits;