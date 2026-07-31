import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  CalendarDays,
  Star,
  Landmark,
  Sparkles,
  Users,
  IndianRupee,
  Flame,
  Building2,
  Route
} from "lucide-react";

import { useParams, Link } from "react-router-dom";
import temples from "../../data/temples";


const TempleDetails = () => {

  const { slug } = useParams();


  const temple = temples.find(
    (item) => item.slug === slug
  );


  if (!temple) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0A08] text-white">
        <h1 className="text-3xl">
          Temple Not Found
        </h1>
      </div>
    );
  }



  return (

    <div className="
    bg-[#0B0A08]
    text-white
    overflow-hidden
    ">


      {/* HERO */}

      <section className="
      relative
      h-[85vh]
      ">

        <img
          src={temple.image}
          alt={temple.name}
          className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          "
        />


        <div className="
        absolute
        inset-0
        bg-gradient-to-t
        from-[#0B0A08]
        via-black/60
        to-transparent
        " />



        <div className="
        relative
        z-10
        max-w-7xl
        mx-auto
        px-6
        h-full
        flex
        items-end
        pb-20
        ">


          <motion.div

          initial={{
            opacity:0,
            y:50
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:.8
          }}

          >


          <span className="
          px-5 py-2
          rounded-full
          bg-yellow-500/20
          border
          border-yellow-400
          text-yellow-400
          ">

          {temple.category}

          </span>



          <h1 className="
          text-5xl
          md:text-7xl
          font-bold
          mt-6
          ">

          {temple.name}

          </h1>



          <p className="
          text-xl
          text-gray-300
          mt-3
          ">

          {temple.deity}

          </p>



          <div className="
          flex
          flex-wrap
          gap-5
          mt-8
          text-sm
          ">


          <div className="
          flex gap-2 items-center
          ">
          <MapPin/>
          {temple.city}, {temple.state}
          </div>



          <div className="
          flex gap-2 items-center
          ">
          <Star className="text-yellow-400"/>
          {temple.rating}
          </div>



          <div className="
          flex gap-2 items-center
          ">
          <Users/>
          {temple.visitors}
          </div>



          </div>


          </motion.div>


        </div>

      </section>





      {/* QUICK INFO */}


      <section className="
      max-w-7xl
      mx-auto
      px-6
      -mt-10
      relative
      z-20
      ">


      <div className="
      grid
      grid-cols-2
      md:grid-cols-5
      gap-5
      ">



      {
      [

      {
      icon:<Clock/>,
      title:"Timings",
      value:temple.timings
      },


      {
      icon:<CalendarDays/>,
      title:"Best Time",
      value:temple.bestTime
      },


      {
      icon:<Landmark/>,
      title:"Established",
      value:temple.established
      },


      {
      icon:<IndianRupee/>,
      title:"Entry",
      value:temple.entryFee
      },


      {
      icon:<Route/>,
      title:"Location",
      value:temple.location
      }

      ]

      .map((item,index)=>(

      <div
      key={index}
      className="
      bg-white/10
      backdrop-blur-xl
      border
      border-white/10
      rounded-2xl
      p-5
      "
      >

      <div className="
      text-yellow-400
      mb-3
      ">
      {item.icon}
      </div>


      <h3 className="
      text-sm
      text-gray-400
      ">
      {item.title}
      </h3>


      <p className="
      mt-2
      text-sm
      ">
      {item.value}
      </p>


      </div>


      ))}



      </div>

      </section>





      {/* ABOUT */}


      <Section title="About The Temple">


      <p className="text-gray-300 leading-8">

      {temple.description}

      </p>


      <p className="
      mt-5
      text-gray-400
      leading-8
      ">

      {temple.shortDescription}

      </p>


      </Section>





      {/* HISTORY */}


      <Section title="History & Legacy">


      <div className="
      border-l
      border-yellow-500
      pl-6
      ">

      <p className="
      text-gray-300
      leading-8
      ">

      {temple.history}

      </p>

      </div>


      </Section>





      {/* ARCHITECTURE */}


      <Section title="Architecture & Heritage">


      <div className="
      bg-white/5
      rounded-3xl
      p-8
      border
      border-white/10
      ">


      <Building2
      className="
      text-yellow-400
      mb-5
      "
      />


      <p className="
      text-gray-300
      leading-8
      ">

      {temple.architecture}

      </p>


      </div>


      </Section>






      {/* SIGNIFICANCE */}


      <Section title="Spiritual Significance">


      <p className="
      text-gray-300
      leading-8
      ">

      {temple.significance}

      </p>


      </Section>






      {/* RITUALS */}


      <ArraySection
      title="Sacred Rituals"
      icon={<Flame/>}
      data={temple.rituals}
      />




      {/* FESTIVALS */}


      <ArraySection
      title="Major Festivals"
      icon={<Sparkles/>}
      data={temple.festivals}
      />





      {/* HIGHLIGHTS */}


      <ArraySection
      title="Temple Highlights"
      data={temple.highlights}
      />





      {/* FACILITIES */}


      <ArraySection
      title="Facilities For Pilgrims"
      data={temple.facilities}
      />







      {/* GALLERY */}



      {
      temple.gallery &&
      <Section title="Temple Gallery">


      <div className="
      grid
      md:grid-cols-3
      gap-6
      ">


      {
      temple.gallery.map((img,index)=>(

      <motion.img

      whileHover={{
        scale:1.05
      }}

      key={index}
      src={img}
      className="
      rounded-3xl
      h-72
      w-full
      object-cover
      "

      />

      ))
      }


      </div>


      </Section>
      }






      {/* CTA */}


      <section className="
      py-20
      px-6
      text-center
      ">


      <div className="
      max-w-4xl
      mx-auto
      bg-gradient-to-r
      from-yellow-500/20
      to-orange-500/20
      border
      border-yellow-500/30
      rounded-3xl
      p-10
      ">


      <h2 className="
      text-4xl
      font-bold
      ">

      Plan Your Spiritual Journey

      </h2>


      <p className="
      text-gray-300
      mt-4
      ">

      Explore more sacred destinations across Bharat.

      </p>



      <Link
      to="/temples"
      className="
      inline-block
      mt-8
      px-8
      py-4
      rounded-full
      bg-yellow-500
      text-black
      font-semibold
      "
      >

      Explore Temples

      </Link>


      </div>


      </section>



    </div>

  );
};





const Section = ({title,children}) => (

<section className="
max-w-7xl
mx-auto
px-6
py-16
">


<h2 className="
text-3xl
md:text-4xl
font-bold
mb-8
text-yellow-400
">

{title}

</h2>


{children}


</section>

);





const ArraySection = ({
title,
data,
icon
})=>(

<Section title={title}>


<div className="
grid
md:grid-cols-3
gap-5
">


{
data?.map((item,index)=>(

<div

key={index}

className="
flex
items-center
gap-4
bg-white/5
border
border-white/10
rounded-2xl
p-5
"

>


{
icon &&
<div className="text-yellow-400">
{icon}
</div>
}


<p>
{item}
</p>


</div>


))
}


</div>


</Section>

);



export default TempleDetails;