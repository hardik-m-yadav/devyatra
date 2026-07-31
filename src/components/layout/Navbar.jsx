import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";


const links = [

{
name:"Home",
path:"/"
},

{
name:"Explore",
path:"/explore"
},

{
name:"Destinations",
path:"/Destinations"
},


{
name:"Temples",
path:"/temples"
},

{
name:"Festivals",
path:"/festivals"
},

{
name:"About",
path:"/about"
}

];



const Navbar =()=>{


const [open,setOpen]=useState(false);



return (

<motion.nav

initial={{
y:-100
}}

animate={{
y:0
}}

transition={{
duration:.7
}}

className="
fixed
top-0
left-0
w-full
z-50
"

>


<div

className="
max-w-7xl
mx-auto

mt-2

px-6

"

>


<div

className="
h-20

rounded-2xl

bg-[#FAF7F0]/90

backdrop-blur-xl

border

border-[#D4A017]/20

shadow-lg

flex

items-center

justify-between

px-8

"

>



{/* Logo */}


<div className="
flex
items-center
gap-3
">


<div

className="
w-12
h-12

rounded-full

bg-[#D4A017]

flex
items-center
justify-center

text-white

text-xl

"

>

ॐ

</div>



<div>

<h1

className="
text-2xl
font-bold

text-[#8B5E34]

"

>

DevYatra

</h1>


<p

className="
text-xs

text-[#8B5E34]/70

"

>

Sacred Heritage Of Bharat

</p>


</div>


</div>





{/* Desktop */}


<div

className="
hidden
lg:flex

items-center

gap-8

"

>


{

links.map((link)=>(


<NavLink

key={link.name}

to={link.path}

className={({isActive})=>`

relative

text-sm

font-medium

text-[#2B2118]

transition

${

isActive
?
""
:
""

}

`}


>


{({isActive})=>(

<>

{link.name}


{

isActive &&

<motion.span

layoutId="active"

className="
absolute

left-0

right-0

- bottom-2

h-[2px]

bg-[#D4A017]

"

/>

}


</>

)}


</NavLink>


))

}



</div>





{/* CTA */}


<Link

to="contact"

className="
hidden
md:block

px-6
py-3

rounded-full

bg-[#8B5E34]

text-white

text-sm

font-semibold

hover:bg-[#6B4423]

transition

"

>

Connect 

</Link>





{/* Mobile */}


<button

onClick={()=>setOpen(!open)}

className="
lg:hidden

text-[#8B5E34]

"

>

{

open
?
<X/>
:
<Menu/>

}

</button>




</div>


</div>





{/* Mobile Menu */}



<AnimatePresence>

{

open &&

<motion.div

initial={{
opacity:0,
y:-20
}}

animate={{
opacity:1,
y:0
}}

exit={{
opacity:0
}}

className="
lg:hidden

mx-6
mt-3

rounded-2xl

bg-[#FAF7F0]

border

border-[#D4A017]/20

p-6

shadow-xl

"

>


<div className="
flex
flex-col
gap-5
">


{

links.map(link=>(

<NavLink

key={link.name}

to={link.path}

onClick={()=>setOpen(false)}

className="
text-[#2B2118]

"

>

{link.name}

</NavLink>

))

}


</div>


</motion.div>

}


</AnimatePresence>


</motion.nav>


)

}


export default Navbar;
