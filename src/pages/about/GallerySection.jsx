import { motion } from "framer-motion";


const gallery = [
  {
    title: "Ayodhya Ram Mandir",
    location: "Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1600100397608-5f2e7d2b6f1c",
  },
  {
    title: "Golden Temple",
    location: "Punjab",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5",
  },
  {
    title: "Varanasi Ghats",
    location: "Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",
  },
  {
    title: "Ancient Temple Architecture",
    location: "India",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada",
  },
  {
    title: "Spiritual Journey",
    location: "Bharat",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
  },
  {
    title: "Temple Heritage",
    location: "India",
    image:
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073",
  },
];


const GallerySection = () => {

return (

<section className="
relative
overflow-hidden
bg-[#050816]
py-24
">


{/* Glow */}

<div className="
absolute
right-0
top-20
h-96
w-96
rounded-full
bg-orange-500/10
blur-[150px]
"/>


<div className="
relative
mx-auto
max-w-7xl
px-6
lg:px-8
">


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

transition={{
duration:.8
}}

className="
mx-auto
max-w-3xl
text-center
"


>


<span className="
rounded-full
border
border-amber-500/30
bg-amber-500/10
px-5
py-2
text-sm
text-amber-300
">

Heritage Gallery

</span>



<h2 className="
mt-6
text-4xl
font-bold
text-white
md:text-5xl
">

A Glimpse Into

<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

India's Sacred Beauty

</span>

</h2>


<p className="
mt-6
text-lg
leading-8
text-gray-400
">

Explore the magnificent temples, sacred places,
and timeless architecture that represent India's
spiritual heritage.

</p>


</motion.div>





{/* Gallery */}

<div className="
mt-16
grid
gap-6

sm:grid-cols-2
lg:grid-cols-3
">


{
gallery.map((item,index)=>(


<motion.div

key={item.title}

initial={{
opacity:0,
scale:.9
}}

whileInView={{
opacity:1,
scale:1
}}

viewport={{
once:true
}}

transition={{
duration:.6,
delay:index*.1
}}


whileHover={{
y:-10
}}

className="
group
relative
h-[320px]
overflow-hidden
rounded-3xl
border
border-white/10
"

>


<img

src={item.image}

alt={item.title}

className="
h-full
w-full
object-cover
transition
duration-700
group-hover:scale-110
"

/>



{/* Overlay */}

<div className="
absolute
inset-0
bg-gradient-to-t
from-black/90
via-black/20
to-transparent
"/>



<div className="
absolute
bottom-0
p-6
">


<h3 className="
text-2xl
font-bold
text-white
">

{item.title}

</h3>


<p className="
mt-2
text-amber-300
">

{item.location}

</p>


</div>


</motion.div>


))

}


</div>



</div>


</section>

)

}


export default GallerySection;