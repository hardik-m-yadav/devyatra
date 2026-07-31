import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";


const QuoteSection = () => {

  return (

    <section className="
    relative
    overflow-hidden
    bg-[#08111f]
    py-28
    ">


      {/* Background Glow */}

      <div className="
      absolute
      left-1/2
      top-1/2
      h-[500px]
      w-[500px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-amber-500/10
      blur-[160px]
      " />


      {/* Floating particles */}

      <motion.div

      animate={{
        y:[0,-20,0],
        rotate:[0,180,360]
      }}

      transition={{
        duration:8,
        repeat:Infinity,
        ease:"linear"
      }}

      className="
      absolute
      left-[15%]
      top-20
      text-amber-400/40
      "
      >

        ✦

      </motion.div>



      <motion.div

      animate={{
        y:[0,25,0],
      }}

      transition={{
        duration:6,
        repeat:Infinity
      }}

      className="
      absolute
      right-[15%]
      bottom-20
      text-orange-400/40
      "
      >

        ✨

      </motion.div>





      <div className="
      relative
      mx-auto
      max-w-5xl
      px-6
      text-center
      ">



        <motion.div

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
          duration:.8
        }}

        >



        <div className="
        mx-auto
        mb-8
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-full
        bg-gradient-to-br
        from-amber-400
        to-orange-500
        text-black
        shadow-xl
        shadow-amber-500/30
        ">

          <Sparkles size={30}/>

        </div>




        <p className="
        text-sm
        uppercase
        tracking-[5px]
        text-amber-300
        ">

          Ancient Wisdom

        </p>




        <h2 className="
        mt-8
        text-3xl
        font-semibold
        leading-relaxed
        text-white

        md:text-5xl
        ">


        "Where devotion meets discovery,
        every journey becomes a story of
        faith, culture, and timeless heritage."


        </h2>




        <p className="
        mt-8
        text-xl
        italic
        text-gray-400
        ">

        — DevYatra Vision

        </p>



        </motion.div>


      </div>


    </section>

  )

}


export default QuoteSection;