import { motion } from "framer-motion";
import { festivals } from "../../data/festivals";
import {
  GiTempleGate,
  GiWheat,
  GiPaintedPottery,
  GiMeditation,
  GiIndiaGate,
  GiWorld
} from "react-icons/gi";


const categories = [

{
title:"Divine Celebrations",
category:"Religious",
icon:<GiTempleGate/>,
description:
"Experience India's sacred festivals dedicated to gods, temples and ancient traditions."
},


{
title:"Harvest Traditions",
category:"Harvest Festival",
icon:<GiWheat/>,
description:
"Celebrate India's agricultural festivals connected with seasons and nature."
},


{
title:"Cultural Heritage",
category:"Cultural",
icon:<GiPaintedPottery/>,
description:
"Discover music, dance, art and regional traditions across India."
},


{
title:"Spiritual Journey",
category:"Spiritual Gathering",
icon:<GiMeditation/>,
description:
"Explore festivals that inspire meditation, devotion and inner peace."
},


{
title:"Regional Wonders",
category:"Regional",
icon:<GiIndiaGate/>,
description:
"Discover unique celebrations from different states of India."
},


{
title:"Global Celebrations",
category:"Pan India",
icon:<GiWorld/>,
description:
"Festivals celebrated across communities and cultures."
}


];





const FestivalCategories=()=>{


return (

<section className="
py-28
bg-[#070b1d]
relative
overflow-hidden
">


<div className="
max-w-7xl
mx-auto
px-6
">



{/* Header */}


<div className="
text-center
mb-16
">


<p className="
text-amber-400
uppercase
tracking-[0.4em]
text-sm
">

Festival Universe

</p>



<h2 className="
text-white
text-4xl
md:text-s6xl
font-serif
font-bold
mt-4
">

Explore India's

<span className="
text-amber-400
">

 Festival Worlds

</span>


</h2>


<p className="
text-gray-400
mt-5
max-w-2xl
mx-auto
">

From ancient rituals to vibrant celebrations,
discover the soul of India through festivals.

</p>


</div>





<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
">


{

categories.map((item,index)=>{


const count = festivals.filter(
festival =>
festival.category
?.includes(item.category)
).length;



return (


<motion.div


key={item.title}


initial={{
opacity:0,
y:50
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
delay:index*0.12
}}


whileHover={{
y:-12,
scale:1.02
}}


className="
group
relative
rounded-3xl
p-8
bg-white/5
border
border-white/10
backdrop-blur-xl
overflow-hidden
hover:border-amber-400/50
transition
"

>


{/* Glow */}


<div className="
absolute
inset-0
bg-gradient-to-br
from-amber-400/10
to-transparent
opacity-0
group-hover:opacity-100
transition
"/>



<div className="
relative
">


<div className="
w-16
h-16
rounded-2xl
bg-amber-400/10
flex
items-center
justify-center
text-4xl
text-amber-400
mb-6
group-hover:scale-110
transition
">

{item.icon}

</div>



<h3 className="
text-white
text-2xl
font-serif
font-bold
">

{item.title}

</h3>



<p className="
text-gray-400
mt-4
leading-relaxed
">

{item.description}

</p>



<div className="
mt-6
text-amber-400
font-semibold
">

{count + 8}+ Festivals

</div>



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



export default FestivalCategories;