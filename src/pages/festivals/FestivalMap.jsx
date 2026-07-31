import React, { useEffect, useState } from "react";
import { festivals } from "../../data/festivals";
import indiaStates from "../../data/indiaStates";
import "./FestivalMap.css";


const FestivalMap = () => {


const [states,setStates] = useState({});
const [selectedState,setSelectedState] = useState(null);



useEffect(()=>{


const stateMap={};


festivals.forEach((festival)=>{


const locations = festival.state.split("/");


locations.forEach((loc)=>{


const state = loc.trim();


if(!stateMap[state]){
stateMap[state]=[];
}


stateMap[state].push(festival);


});


});


setStates(stateMap);



},[]);




const handleStateClick=(state)=>{


if(states[state]){


setSelectedState({

name:state,

festivals:states[state]

});


}


};




return (

<section className="
min-h-screen
bg-[#050816]
py-24
text-white
">


<div className="
max-w-7xl
mx-auto
px-6
">



<div className="text-center mb-16">


<h2 className="
text-5xl
font-serif
font-bold
bg-gradient-to-r
from-yellow-400
via-orange-400
to-yellow-600
text-transparent
bg-clip-text
">

Festival Map Of India

</h2>


<p className="
mt-4
text-gray-400
text-lg
">

Discover festivals according to Indian regions

</p>


</div>





<div className="
grid
lg:grid-cols-3
gap-10
items-center
">





{/* MAP */}


<div className="
lg:col-span-2
festival-map-box
">


<img

src="/india.svg"

alt="India Map"

className="india-map"

/>



{


Object.entries(indiaStates).map(([state,position])=>(


<div

key={state}

className="state-dot"

style={{

left:`${position.x}%`,

top:`${position.y}%`

}}


onClick={()=>handleStateClick(state)}


title={state}


>


</div>




))


}




</div>







{/* DETAILS */}


<div>


{

selectedState ?



<div className="
bg-white/10
border
border-yellow-400/30
rounded-3xl
p-8
backdrop-blur-xl
">


<h3 className="
text-3xl
text-yellow-400
font-serif
mb-5
">

{selectedState.name}

</h3>



<p className="
text-gray-300
mb-6
">

{selectedState.festivals.length}
Major Festivals

</p>



<div className="space-y-3">


{


selectedState.festivals.map((festival)=>(


<div

key={festival.id}

className="
bg-black/30
rounded-xl
p-4
border
border-white/10
hover:border-yellow-400
transition
">


<h4 className="
text-lg
font-semibold
">

{festival.title}

</h4>


<p className="
text-sm
text-gray-400
">

{festival.category}

</p>


</div>


))


}



</div>



</div>



:



<div className="
bg-white/5
rounded-3xl
p-10
border
border-yellow-400/20
">


<h3 className="
text-2xl
font-serif
text-yellow-400
">

Explore India

</h3>


<p className="
mt-4
text-gray-400
">

Click states to discover festivals.

</p>


</div>


}



</div>



</div>


</div>


</section>


)

}


export default FestivalMap;