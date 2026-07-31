import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  ArrowLeft,
  ArrowRight
} from "lucide-react";


const temples = [

{
name:"Brihadeeswarar Temple",
location:"Thanjavur, Tamil Nadu",
description:
"A UNESCO World Heritage masterpiece known for its grand Dravidian architecture and thousand-year-old history.",
image:
"https://images.unsplash.com/photo-1701665837448-cdbb9fab5a0d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QnJpaGFkZWVzd2FyYXIlMjBUZW1wbGV8ZW58MHx8MHx8fDA%3D"
},


{
name:"Jagannath Temple",
location:"Puri, Odisha",
description:
"One of India's most sacred Char Dham temples, famous for the grand Rath Yatra festival.",
image:
"https://images.unsplash.com/photo-1567413176850-58558cbc9593?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8amFnYW5uYXRofGVufDB8fDB8fHww"
},


{
name:"Kashi Vishwanath Temple",
location:"Varanasi, Uttar Pradesh",
description:
"One of the twelve Jyotirlingas, located in the eternal city of Kashi beside the Ganga.",
image:
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrZZvPvn2iDe0SBNX3urSnnzGrjX7jDega2qNUUJ9u1w&s=10"
},


{
name:"Tirupati Balaji Temple",
location:"Tirumala, Andhra Pradesh",
description:
"One of the world's most visited pilgrimage sites dedicated to Lord Venkateswara.",
image:
"https://images.unsplash.com/photo-1705723116788-d11fa6e3f415?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGlydXBhdGklMjBiYWxhaml8ZW58MHx8MHx8fDA%3D"
},


{
name:"Meenakshi Amman Temple",
location:"Madurai, Tamil Nadu",
description:
"A spectacular temple famous for colorful towers, sculptures and ancient Tamil culture.",
image:
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJRv3enQ4_76T5z2_Vx1Yuqzobq876b2b7c_tWF0w8SQ&s=10"
},


{
name:"Golden Temple",
location:"Amritsar, Punjab",
description:
"A symbol of peace, spirituality and architectural beauty surrounded by the holy Sarovar.",
image:
"https://plus.unsplash.com/premium_photo-1697730396642-7a338ffc2852?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdvbGRlbiUyMHRlbXBsZXxlbnwwfHwwfHx8MA%3D%3D"
}

];



const FeaturedTemples =()=>{


const [active,setActive]=useState(0);



useEffect(()=>{


const timer=setInterval(()=>{


setActive((prev)=>
(prev+1)%temples.length
);


},6000);


return()=>clearInterval(timer);


},[]);





const temple=temples[active];



const next=()=>{

setActive((active+1)%temples.length);

};


const previous=()=>{

setActive(
(active-1+temples.length)%temples.length
);

};





return (

<section

className="
relative

py-24

bg-[#071A33]

overflow-hidden

"

>



{/* Gold Glow */}


<div

className="
absolute

left-0

top-20

w-[400px]

h-[300px]

bg-[#D4AF37]/20

blur-[120px]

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



{/* Heading */}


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

mb-14

"

>


<p

className="
uppercase

tracking-[5px]

text-sm

text-[#D4AF37]

mb-5

"

>

Divine Places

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

Featured

<span className="
text-[#D4AF37]
">

 Temples

</span>


</h2>


<p

className="
mt-5

text-[#B8C7DD]

max-w-2xl

mx-auto

"

>

Explore India's most sacred temples,
where history, architecture and devotion meet.

</p>


</motion.div>







{/* Main Card */}


<div

className="
relative

grid

lg:grid-cols-2

gap-10

items-center

"

>



{/* Image */}


<div

className="
relative

h-[450px]

rounded-3xl

overflow-hidden

border

border-[#D4AF37]/30

"

>


<AnimatePresence mode="wait">


<motion.img

key={temple.image}

src={temple.image}

alt={temple.name}

initial={{

opacity:0,

scale:1.1

}}

animate={{

opacity:1,

scale:1

}}

exit={{

opacity:0

}}

transition={{

duration:1

}}

className="
w-full

h-full

object-cover

"

/>


</AnimatePresence>




<div

className="
absolute

inset-0

bg-gradient-to-t

from-[#050B18]

via-transparent

to-transparent

"

/>


</div>








{/* Content */}


<motion.div

key={temple.name}

initial={{

opacity:0,

x:40

}}

animate={{

opacity:1,

x:0

}}

transition={{

duration:.7

}}

>


<div

className="
flex

items-center

gap-2

text-[#F5D98B]

mb-5

"

>

<MapPin size={18}/>

{temple.location}

</div>



<h3

className="
text-4xl

md:text-5xl

font-serif

font-bold

text-[#FFF8E7]

"

>

{temple.name}

</h3>



<p

className="
mt-6

text-lg

leading-relaxed

text-[#B8C7DD]

"

>

{temple.description}

</p>





<div

className="
mt-8

flex

gap-4

"

>


<button

onClick={previous}

className="
w-12

h-12

rounded-full

border

border-[#D4AF37]/40

text-[#D4AF37]

flex

items-center

justify-center

hover:bg-[#D4AF37]

hover:text-[#071A33]

transition

"

>

<ArrowLeft size={20}/>

</button>




<button

onClick={next}

className="
w-12

h-12

rounded-full

bg-[#D4AF37]

text-[#071A33]

flex

items-center

justify-center

hover:scale-110

transition

"

>

<ArrowRight size={20}/>

</button>



</div>


</motion.div>



</div>








{/* Indicators */}


<div

className="
mt-12

flex

justify-center

gap-3

"

>

{

temples.map((_,index)=>(


<button

key={index}

onClick={()=>setActive(index)}

className={`
h-2

rounded-full

transition-all

${

active===index

?

"w-12 bg-[#D4AF37]"

:

"w-4 bg-white/30"

}

`}

/>


))

}


</div>




</div>


</section>

)

}


export default FeaturedTemples;