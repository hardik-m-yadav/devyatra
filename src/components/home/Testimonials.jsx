// import { motion } from "framer-motion";
// import { Quote, Star } from "lucide-react";


// const testimonials = [
//   {
//     name: "Aarav Sharma",
//     place: "Delhi",
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
//     review:
//       "DevYatra made my spiritual journey planning easier. The temple stories and heritage information are beautifully presented.",
//   },

//   {
//     name: "Priya Mehta",
//     place: "Mumbai",
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
//     review:
//       "The way DevYatra presents India's festivals and traditions feels like exploring Bharat digitally.",
//   },

//   {
//     name: "Rajesh Verma",
//     place: "Varanasi",
//     image:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
//     review:
//       "A beautiful platform for discovering sacred places, ancient temples and the spiritual heritage of India.",
//   },

// ];


// const Testimonials = () => {

//   return (

//     <section
//       className="
//       relative
//       py-28
//       bg-[#071A33]
//       overflow-hidden
//       "
//     >


//       {/* Glow */}

//       <div
//         className="
//         absolute
//         top-20
//         left-1/2
//         -translate-x-1/2
//         w-[600px]
//         h-[300px]
//         bg-[#D4AF37]/10
//         blur-[120px]
//         rounded-full
//         "
//       />



//       <div
//         className="
//         relative
//         max-w-7xl
//         mx-auto
//         px-6
//         "
//       >



//         {/* Heading */}

//         <motion.div

//           initial={{
//             opacity:0,
//             y:40
//           }}

//           whileInView={{
//             opacity:1,
//             y:0
//           }}

//           viewport={{
//             once:true
//           }}

//           className="
//           text-center
//           mb-16
//           "

//         >


//           <p
//             className="
//             text-[#D4AF37]
//             uppercase
//             tracking-[6px]
//             text-sm
//             "
//           >
//             Devotee Experiences
//           </p>



//           <h2
//             className="
//             mt-5
//             text-4xl
//             md:text-6xl
//             font-serif
//             font-bold
//             text-[#FFF8E7]
//             "
//           >

//             Stories From

//             <span
//               className="
//               text-[#D4AF37]
//               "
//             >
//               {" "}
//               Bharat
//             </span>

//           </h2>



//           <p
//             className="
//             mt-5
//             max-w-2xl
//             mx-auto
//             text-[#B8C7DD]
//             "
//           >
//             Experiences of travellers discovering India's timeless spiritual heritage.
//           </p>


//         </motion.div>





//         {/* Cards */}


//         <div
//           className="
//           grid
//           grid-cols-1
//           md:grid-cols-3
//           gap-8
//           "
//         >


//           {
//             testimonials.map((item,index)=>(


//               <motion.div

//                 key={index}

//                 initial={{
//                   opacity:0,
//                   y:60
//                 }}

//                 whileInView={{
//                   opacity:1,
//                   y:0
//                 }}

//                 viewport={{
//                   once:true
//                 }}

//                 transition={{
//                   delay:index*0.15
//                 }}

//                 whileHover={{
//                   y:-10
//                 }}

//                 className="
//                 relative
//                 rounded-3xl
//                 bg-white/5
//                 backdrop-blur-xl
//                 border
//                 border-white/10
//                 p-8
//                 "

//               >


//                 <Quote
//                   size={40}
//                   className="
//                   text-[#D4AF37]
//                   mb-5
//                   "
//                 />



//                 <p
//                   className="
//                   text-white/80
//                   leading-7
//                   "
//                 >
//                   "{item.review}"
//                 </p>



//                 <div
//                   className="
//                   mt-8
//                   flex
//                   items-center
//                   gap-4
//                   "
//                 >


//                   <img

//                     src={item.image}

//                     alt={item.name}

//                     className="
//                     w-14
//                     h-14
//                     rounded-full
//                     object-cover
//                     border
//                     border-[#D4AF37]
//                     "

//                   />



//                   <div>

//                     <h3
//                       className="
//                       text-white
//                       font-semibold
//                       "
//                     >
//                       {item.name}
//                     </h3>


//                     <p
//                       className="
//                       text-white/50
//                       text-sm
//                       "
//                     >
//                       {item.place}
//                     </p>


//                   </div>


//                 </div>




//                 <div
//                   className="
//                   flex
//                   gap-1
//                   mt-5
//                   "
//                 >

//                   {
//                     [1,2,3,4,5].map((star)=>(
                      
//                       <Star
//                         key={star}
//                         size={16}
//                         fill="#D4AF37"
//                         className="text-[#D4AF37]"
//                       />

//                     ))
//                   }

//                 </div>


//               </motion.div>


//             ))
//           }


//         </div>


//       </div>


//     </section>

//   );

// };


// export default Testimonials;





import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";


const testimonials = [

{
name:"Aarav Sharma",
place:"Delhi",
image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
review:"DevYatra helped me discover India's sacred temples with beautiful stories and guides."
},

{
name:"Priya Mehta",
place:"Mumbai",
image:"https://images.unsplash.com/photo-1494790108377-be9c29b29330",
review:"The festival information feels authentic and exploring Bharat feels magical."
},

{
name:"Rajesh Verma",
place:"Varanasi",
image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
review:"A wonderful platform to learn about temples, traditions and spiritual journeys."
},

{
name:"Ananya Singh",
place:"Ayodhya",
image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb",
review:"DevYatra beautifully connects culture, history and spirituality."
},

{
name:"Vikram Joshi",
place:"Haridwar",
image:"https://images.unsplash.com/photo-1501196354995-cbb51c65aaea",
review:"Planning pilgrimage journeys has become easier because of DevYatra."
},

{
name:"Sneha Kapoor",
place:"Bangalore",
image:"https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
review:"A premium experience for discovering India's heritage."
}

];



const Testimonials=()=>{


const [start,setStart]=useState(0);



useEffect(()=>{

const interval=setInterval(()=>{

setStart(prev=>
(prev+1)%testimonials.length
)

},4000);


return()=>clearInterval(interval);


},[]);



const cards=[

testimonials[start],

testimonials[(start+1)%testimonials.length],

testimonials[(start+2)%testimonials.length]

];



return(

<section className="
relative
py-28
bg-[#071A33]
overflow-hidden
">


<div className="
max-w-7xl
mx-auto
px-6
">


<div className="
text-center
mb-14
">


<p className="
text-[#D4AF37]
uppercase
tracking-[5px]
text-sm
">

Testimonials

</p>


<h2 className="
mt-4
text-3xl
md:text-6xl
font-serif
font-bold
text-white
">

Stories From

<span className="
text-[#D4AF37]
">
 Bharat
</span>

</h2>


</div>




<div className="
grid
md:grid-cols-3
gap-8
overflow-hidden
">


<AnimatePresence mode="popLayout">


{
cards.map((item,index)=>(


<motion.div

key={item.name}

initial={{
opacity:0,
x:120
}}

animate={{
opacity:1,
x:0
}}

exit={{
opacity:0,
x:-120
}}

transition={{
duration:.6,
delay:index*.1
}}

className="
bg-white/5
border
border-white/10
backdrop-blur-xl
rounded-3xl
p-7
"

>


<Quote

className="
text-[#D4AF37]
mb-5
"

/>


<p className="
text-white/70
text-sm
leading-7
">

"{item.review}"

</p>



<div className="
flex
items-center
gap-4
mt-7
">


<img

src={`${item.image}?auto=format&fit=crop&w=200&q=80`}

className="
w-14
h-14
rounded-full
object-cover
border
border-[#D4AF37]
"

/>


<div>

<h3 className="
text-white
font-semibold
">

{item.name}

</h3>


<p className="
text-white/50
text-sm
">

{item.place}

</p>


<div className="flex mt-2">

{
[1,2,3,4,5].map(i=>(

<Star

key={i}

size={13}

fill="#D4AF37"

className="text-[#D4AF37]"

/>

))
}

</div>


</div>


</div>


</motion.div>


))

}


</AnimatePresence>


</div>


</div>


</section>

)

}


export default Testimonials;