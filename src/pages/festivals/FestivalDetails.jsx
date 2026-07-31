import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { festivals } from "../../data/festivals";


const Section = ({title, items}) => {

    if(!items || items.length === 0) return null;

    return (
        <section className="mb-12">

            <h2 className="text-3xl font-bold text-amber-400 mb-5">
                {title}
            </h2>


            <div className="grid md:grid-cols-2 gap-4">

                {items.map((item,index)=>(

                    <motion.div
                    key={index}
                    initial={{opacity:0,y:20}}
                    whileInView={{opacity:1,y:0}}
                    transition={{delay:index*0.05}}
                    viewport={{once:true}}
                    className="
                    bg-white/5
                    border
                    border-white/10
                    rounded-xl
                    p-4
                    text-gray-200
                    hover:border-amber-400/40
                    transition
                    "
                    >

                    {item}

                    </motion.div>

                ))}

            </div>

        </section>
    )
}



function FestivalDetails(){

const {slug}=useParams();


const festival = festivals.find(
    item=>item.slug===slug
);


if(!festival){

    return(

        <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center">

            Festival Not Found

        </div>

    )

}



return (

<div className="min-h-screen bg-[#050816] text-white">


{/* HERO */}

<section className="relative h-[100vh]">


<img
src={festival.image}
alt={festival.title}
className="
w-full
h-full
object-cover
"
/>


<div className="
absolute inset-0
bg-gradient-to-t
from-[#050816]
via-black/60
to-transparent
"/>



<div className="
absolute
bottom-10
left-5
md:left-20
max-w-4xl
">


<motion.h1

initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}

className="
text-4xl
md:text-6xl
font-bold
text-amber-400
"

>

{festival.title}

</motion.h1>


<p className="
mt-5
text-lg
text-gray-200
">

{festival.description}

</p>



</div>



</section>





<div className="
max-w-6xl
mx-auto
px-5
py-16
">


{/* BASIC INFO */}


<div className="
grid
md:grid-cols-4
gap-5
mb-16
">


{[
["Month",festival.month],
["State",festival.state],
["Duration",festival.duration],
["Category",festival.category]

].map((item,index)=>(


<div
key={index}
className="
bg-white/5
border border-white/10
rounded-xl
p-5
"
>


<h3 className="text-amber-400">
{item[0]}
</h3>


<p className="mt-2">
{item[1]}
</p>


</div>


))}


</div>





{/* HISTORY */}


<Section
title="History"
items={[festival.history]}
/>




<Section
title="Significance"
items={[festival.significance]}
/>




<Section
title="Mythology"
items={[festival.mythology]}
/>





<Section
title="Rituals"
items={festival.rituals}
/>



<Section
title="Traditions"
items={festival.traditions}
/>



<Section
title="Foods"
items={festival.foods}
/>



<Section
title="Dress Code"
items={festival.dressCode}
/>



<Section
title="Offerings"
items={festival.offerings}
/>



<Section
title="Festival Highlights"
items={festival.highlights}
/>



<Section
title="Best Places To Experience"
items={festival.bestPlaces}
/>



<Section
title="Nearby Destinations"
items={festival.nearbyDestinations}
/>




<Section
title="Travel Tips"
items={festival.travelTips}
/>



<Section
title="Photography Tips"
items={festival.photographyTips}
/>



<Section
title="Cultural Etiquette"
items={festival.culturalEtiquette}
/>




<Section
title="Eco Friendly Tips"
items={festival.ecoFriendlyTips}
/>




{/* CTA */}


<div
className="
mt-16
bg-gradient-to-r
from-amber-500/20
to-orange-500/20
border
border-amber-400/30
rounded-2xl
p-10
text-center
"
>


<h2 className="
text-3xl
font-bold
text-amber-400
">

Plan Your Spiritual Journey

</h2>


<p className="mt-3 text-gray-300">

Explore temples, rituals and sacred destinations connected with this festival.

</p>


<Link

to="/festivals"

className="
inline-block
mt-6
px-8
py-3
rounded-full
bg-amber-500
text-black
font-semibold
hover:bg-amber-400
transition
"

>

Explore More Festivals

</Link>


</div>



</div>


</div>


)

}


export default FestivalDetails;