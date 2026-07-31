import { motion } from "framer-motion";
import { Mountain, Sparkles, MapPin } from "lucide-react";


const yatras = [
  {
    id: 1,

    title: "Char Dham Yatra",

    subtitle: "Journey to the Four Sacred Abodes",

    description:
      "Experience India's most revered pilgrimage journey connecting Badrinath, Dwarka, Jagannath Puri and Rameswaram.",

    places: [
      "Badrinath",
      "Dwarka",
      "Jagannath Puri",
      "Rameswaram"
    ],

    icon: Mountain,

    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23"
  },


  {
    id: 2,

    title: "Jyotirlinga Yatra",

    subtitle: "Sacred Shiva Pilgrimage",

    description:
      "Explore the twelve divine Jyotirlingas of Lord Shiva spread across different regions of India.",

    places: [
      "Somnath",
      "Kedarnath",
      "Mahakaleshwar",
      "Kashi Vishwanath"
    ],

    icon: Sparkles,

    image:
      "https://images.unsplash.com/photo-1597149302108-6d7e7d4c3f91"
  },


  {
    id: 3,

    title: "Shakti Peetha Yatra",

    subtitle: "Divine Goddess Pilgrimage",

    description:
      "Discover sacred Shakti Peethas dedicated to Goddess Adi Shakti and ancient spiritual traditions.",

    places: [
      "Kamakhya",
      "Vaishno Devi",
      "Kalighat",
      "Jwala Ji"
    ],

    icon: MapPin,

    image:
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca"
  }
];



function SacredYatras() {


return (

<section
className="
relative
overflow-hidden
py-24
bg-[#0B1020]
"
>


{/* Golden Background Glow */}

<div
className="
absolute
top-10
left-1/2
-translate-x-1/2
w-[500px]
h-[500px]
bg-amber-400/10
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

transition={{
duration:0.6
}}

viewport={{
once:true
}}

className="
text-center
mb-16
"

>


<p
className="
text-amber-400
font-semibold
tracking-[0.3em]
uppercase
text-sm
"
>

Sacred Journeys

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

Explore India's Holy Yatras

</h2>



<p
className="
text-slate-300
mt-5
max-w-2xl
mx-auto
"
>

Follow ancient spiritual paths connecting India's most sacred temples and traditions.

</p>


</motion.div>





{/* Cards */}

<div
className="
grid
md:grid-cols-3
gap-8
"
>


{
yatras.map((yatra,index)=>{


const Icon = yatra.icon;


return (

<motion.div

key={yatra.id}


initial={{
opacity:0,
y:50
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
delay:index*0.15,
duration:0.5
}}


viewport={{
once:true
}}


whileHover={{
y:-10
}}


className="
group
relative
overflow-hidden
rounded-3xl
bg-white/10
backdrop-blur-xl
border
border-amber-400/20
shadow-[0_0_40px_rgba(212,175,55,0.15)]
"

>



{/* Image */}

<div
className="
relative
h-60
overflow-hidden
"
>


<img

src={yatra.image}

alt={yatra.title}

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
from-[#0B1020]
via-transparent
to-transparent
"
/>


</div>




{/* Content */}

<div
className="
p-7
"
>


<div
className="
w-14
h-14
rounded-full
bg-amber-400/20
border
border-amber-400/30
flex
items-center
justify-center
mb-5
"
>


<Icon

size={26}

className="
text-amber-400
"

/>


</div>




<h3
className="
text-2xl
font-bold
text-white
"
>

{yatra.title}

</h3>



<p
className="
text-amber-400
text-sm
mt-2
"
>

{yatra.subtitle}

</p>




<p
className="
text-slate-300
mt-4
leading-relaxed
"
>

{yatra.description}

</p>




<div
className="
flex
flex-wrap
gap-2
mt-6
"
>

{

yatra.places.map(place=>(

<span

key={place}

className="
px-3
py-1
text-xs
rounded-full
bg-amber-400/10
text-amber-300
border
border-amber-400/20
"

>

{place}

</span>

))

}

</div>




<button

className="
mt-7
text-amber-400
font-semibold
hover:text-amber-300
transition
"

>

Explore Yatra →

</button>



</div>



</motion.div>


)

})

}


</div>


</div>


</section>

)

}


export default SacredYatras;