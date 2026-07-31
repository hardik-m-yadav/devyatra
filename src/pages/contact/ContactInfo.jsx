import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Clock
} from "lucide-react";


const contactDetails = [
  {
    icon: MapPin,
    title: "Our Location",
    text: "Nagpur, Maharashtra, India",
  },

  {
    icon: Phone,
    title: "Call Us",
    text: "+91 XXXXX XXXXX",
  },

  {
    icon: Mail,
    title: "Email Address",
    text: "support@devyatra.com",
  },

  {
    icon: Clock,
    title: "Working Hours",
    text: "Mon - Sat | 9:00 AM - 6:00 PM",
  },
];



const ContactInfo = () => {


return (

<section className="
bg-[#050816]
py-20
sm:py-24
">


<div className="
mx-auto
max-w-7xl
px-5

sm:px-6
lg:px-8
">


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
duration:.7
}}

className="
mb-12
text-center
"

>


<p className="
text-sm
uppercase
tracking-[4px]
text-amber-300
">

Connect With Us

</p>


<h2 className="
mt-4
text-3xl
font-bold
text-white

sm:text-4xl
md:text-5xl
">

We're Here To

<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

Guide Your Journey

</span>


</h2>


<p className="
mx-auto
mt-5
max-w-2xl
text-gray-400
">

Have questions about temples,
festivals, pilgrimage or partnerships?
Reach out to our team.

</p>


</motion.div>




<div className="
grid
grid-cols-1
gap-5

sm:grid-cols-2
">


{
contactDetails.map((item,index)=>{

const Icon=item.icon;


return (

<motion.div

key={item.title}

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

transition={{
delay:index*.1
}}

whileHover={{
y:-6
}}

className="
rounded-3xl
border
border-white/10
bg-white/5
p-6
backdrop-blur-xl
"

>


<div className="
flex
items-start
gap-4
">


<div className="
flex
h-12
w-12
shrink-0
items-center
justify-center
rounded-xl
bg-gradient-to-br
from-amber-400
to-orange-500
">

<Icon
size={22}
className="text-black"
/>

</div>



<div>

<h3 className="
text-lg
font-semibold
text-white
">

{item.title}

</h3>


<p className="
mt-2
text-sm
leading-6
text-gray-400
">

{item.text}

</p>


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


export default ContactInfo;