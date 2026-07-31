import { motion } from "framer-motion";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";
import { festivals } from "../../data/festivals";


const FestivalsBharat = () => {


return (

<section

className="
relative
py-28
bg-[#061326]
overflow-hidden
"

>


{/* GLOWS */}

<div

className="
absolute
top-0
right-[-150px]
w-[450px]
h-[450px]
bg-[#D4AF37]/20
rounded-full
blur-[120px]
"

/>


<div

className="
absolute
bottom-0
left-[-150px]
w-[400px]
h-[400px]
bg-blue-500/20
rounded-full
blur-[120px]
"

/>





<div

className="
relative
z-10
max-w-6xl
mx-auto
px-5
sm:px-8
"

>



{/* HEADER */}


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
max-w-3xl
mx-auto
"

>


<div

className="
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
text-sm
backdrop-blur-xl
"

>

<Sparkles size={16}/>

Cultural Journey Of India

</div>




<h2

className="
mt-6
text-4xl
sm:text-5xl
md:text-6xl
font-serif
font-bold
text-white
"

>

Festivals Of

<span

className="
block
text-transparent
bg-gradient-to-r
from-[#F8E7A1]
via-[#D4AF37]
to-[#9A6B00]
bg-clip-text
"

>

Bharat

</span>


</h2>




<p

className="
mt-5
text-white/70
text-base
sm:text-lg
"

>

Experience India's traditions, celebrations and
spiritual moments throughout the year.

</p>


</motion.div>







{/* TIMELINE */}



<div

className="
mt-20
relative
"

>


{/* LINE */}

<div

className="
absolute
left-3
md:left-1/2
top-0
bottom-0
w-[2px]
bg-[#D4AF37]/40
"

/>





{

festivals.slice(0,6).map((festival,index)=>(


<motion.div


key={festival.id}


initial={{

opacity:0,
y:50

}}


whileInView={{

opacity:1,
y:0

}}


viewport={{

once:true

}}


transition={{

duration:.6,
delay:index*.12

}}



className="
relative
mb-14
md:mb-20
md:grid
md:grid-cols-2
md:items-center
"

>



{/* DOT */}


<div

className="
absolute
left-0
md:left-1/2
md:-translate-x-1/2
top-8
w-6
h-6
rounded-full
bg-[#D4AF37]
border-4
border-[#061326]
z-10
"

/>






{/* IMAGE */}



<div

className={`
pl-10
md:px-8
${index%2===0
?"md:order-1"
:"md:order-2"
}
`}

>


<div

className="
overflow-hidden
rounded-3xl
border
border-white/10
"

>


<img

src={festival.image}

alt={festival.title}

className="
w-full
h-52
sm:h-64
object-cover
transition
duration-700
hover:scale-110
"

/>


</div>


</div>







{/* CONTENT */}


<div

className={`
mt-6
md:mt-0
pl-10
md:px-8
${index%2===0
?"md:order-2"
:"md:order-1"
}
`}

>


<div

className="
rounded-3xl
bg-white/10
backdrop-blur-xl
border
border-white/10
p-5
sm:p-7
text-white
"

>


<div

className="
flex
items-center
gap-2
text-[#D4AF37]
text-sm
"

>

<Calendar size={15}/>

{festival.month}

</div>




<h3

className="
mt-3
text-2xl
sm:text-3xl
font-serif
font-bold
"

>

{festival.title}

</h3>




<p

className="
mt-2
text-[#F8E7A1]
text-sm
"

>

{festival.category}

</p>



<p

className="
mt-4
text-white/70
text-sm
sm:text-base
leading-relaxed
"

>

{festival.description}

</p>



</div>


</div>





</motion.div>


))


}


</div>








{/* BUTTON */}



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
mt-12
flex
justify-center
"

>


<button

className="
group
flex
items-center
gap-3
px-8
py-4
rounded-full
bg-gradient-to-r
from-[#D4AF37]
to-[#9A6B00]
text-[#061326]
font-bold
shadow-lg
hover:scale-105
transition
"

>
    


Explore All Festivals


<ArrowRight

size={18}

className="
group-hover:translate-x-1
transition
"

/>


</button>


</motion.div>





</div>



</section>


)

}


export default FestivalsBharat;