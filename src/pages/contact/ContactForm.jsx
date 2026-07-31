import { motion } from "framer-motion";
import {
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  ChevronDown,
} from "lucide-react";


const ContactForm = () => {


  return (

<section
id="contact-form"
className="
bg-[#050816]
py-20
sm:py-24
"
>


<div className="
mx-auto
max-w-7xl
px-5

sm:px-6
lg:px-8
">


<div className="
grid
grid-cols-1
gap-12

lg:grid-cols-2
lg:items-start
">



{/* LEFT CONTENT */}


<motion.div

initial={{
opacity:0,
x:-40
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
duration:.7
}}

>


<p className="
text-sm
uppercase
tracking-[4px]
text-amber-300
">

Send A Message

</p>



<h2 className="
mt-5
text-3xl
font-bold
text-white

sm:text-4xl
md:text-5xl
">

Start Your

<span className="
block
bg-gradient-to-r
from-amber-300
to-orange-500
bg-clip-text
text-transparent
">

Journey With Us

</span>

</h2>



<p className="
mt-6
max-w-lg
leading-7
text-gray-400
">

Whether you need information about
ancient temples, pilgrimage routes,
festivals, or collaboration opportunities,
share your thoughts with us.

Our team will get back to you soon.

</p>



<div className="
mt-10
rounded-3xl
border
border-white/10
bg-white/5
p-6
backdrop-blur-xl
">


<h3 className="
text-xl
font-semibold
text-white
">

Why Contact DevYatra?

</h3>



<ul className="
mt-5
space-y-4
text-gray-400
">


<li className="flex gap-3">

<span className="text-amber-400">
✓
</span>

Verified temple information

</li>



<li className="flex gap-3">

<span className="text-amber-400">
✓
</span>

Pilgrimage guidance

</li>



<li className="flex gap-3">

<span className="text-amber-400">
✓
</span>

Heritage contribution support

</li>



<li className="flex gap-3">

<span className="text-amber-400">
✓
</span>

Quick response from our team

</li>


</ul>


</div>


</motion.div>






{/* FORM */}



<motion.div

initial={{
opacity:0,
x:40
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
duration:.7
}}

>


<form

className="
rounded-[32px]
border
border-white/10
bg-white/5
p-6
backdrop-blur-xl

sm:p-8
"

>


<div className="
grid
grid-cols-1
gap-5

sm:grid-cols-2
">



<InputField

icon={User}

placeholder="Your Name"

/>



<InputField

icon={Mail}

placeholder="Email Address"

/>



<InputField

icon={Phone}

placeholder="Phone Number"

/>



<div className="
relative
">


<select

className="
h-14
w-full
appearance-none
rounded-xl
border
border-white/10
bg-black/20
px-4
pr-10
text-sm
text-gray-300
outline-none

focus:border-amber-400
"

>


<option>
Select Inquiry
</option>


<option>
Temple Information
</option>


<option>
Pilgrimage Support
</option>


<option>
Partnership
</option>


<option>
Technical Support
</option>


</select>



<ChevronDown

className="
absolute
right-4
top-1/2
-translate-y-1/2
text-gray-400
"

size={18}

/>


</div>


</div>





<div className="
relative
mt-5
">


<MessageSquare

className="
absolute
left-4
top-4
text-gray-400
"

size={20}

/>


<textarea

rows="5"

placeholder="Write your message..."

className="
w-full
resize-none
rounded-xl
border
border-white/10
bg-black/20
py-4
pl-12
pr-4
text-sm
text-white
outline-none

placeholder:text-gray-500

focus:border-amber-400
"

/>


</div>





<motion.button

whileHover={{
scale:1.03
}}

whileTap={{
scale:.97
}}

type="submit"

className="
mt-6
flex
w-full
items-center
justify-center
gap-2
rounded-full
bg-gradient-to-r
from-amber-400
to-orange-500
py-4
font-semibold
text-black
"

>


Send Message

<Send size={20}/>


</motion.button>



</form>



</motion.div>



</div>


</div>


</section>


  );

};





const InputField = ({
icon:Icon,
placeholder
}) => {


return (

<div className="
relative
">


<Icon

size={19}

className="
absolute
left-4
top-1/2
-translate-y-1/2
text-gray-400
"

/>


<input

type="text"

placeholder={placeholder}

className="
h-14
w-full
rounded-xl
border
border-white/10
bg-black/20
pl-12
pr-4
text-sm
text-white
outline-none

placeholder:text-gray-500

focus:border-amber-400
"

/>


</div>

)

}


export default ContactForm;