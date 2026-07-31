import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";


const AboutCTA = () => {

  return (

    <section className="
    relative
    overflow-hidden
    bg-[#050816]
    py-28
    ">


      {/* Background Glow */}

      <div className="
      absolute
      left-1/2
      top-1/2
      h-[450px]
      w-[450px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-amber-500/20
      blur-[150px]
      " />


      {/* Decorative Circle */}

      <motion.div

      animate={{
        rotate:360
      }}

      transition={{
        duration:25,
        repeat:Infinity,
        ease:"linear"
      }}

      className="
      absolute
      right-10
      top-10
      hidden
      h-40
      w-40
      rounded-full
      border
      border-amber-400/20

      md:block
      "

      />



      <div className="
      relative
      mx-auto
      max-w-5xl
      px-6
      ">


        <motion.div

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
          duration:.8
        }}

        className="
        rounded-[40px]
        border
        border-white/10
        bg-white/5
        px-6
        py-14
        text-center
        backdrop-blur-xl

        md:px-16
        "

        >



          {/* Icon */}

          <motion.div

          animate={{
            y:[0,-10,0]
          }}

          transition={{
            duration:3,
            repeat:Infinity
          }}

          className="
          mx-auto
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
          shadow-lg
          shadow-amber-500/30
          "

          >

            <Sparkles size={32}/>

          </motion.div>




          <p className="
          mt-8
          text-sm
          uppercase
          tracking-[5px]
          text-amber-300
          ">

          Begin Your Journey

          </p>




          <h2 className="
          mt-5
          text-4xl
          font-bold
          leading-tight
          text-white

          md:text-6xl
          ">


          Discover India's

          <span className="
          block
          bg-gradient-to-r
          from-amber-300
          to-orange-500
          bg-clip-text
          text-transparent
          ">

          Sacred Heritage

          </span>


          </h2>




          <p className="
          mx-auto
          mt-6
          max-w-3xl
          text-lg
          leading-8
          text-gray-400
          ">

          From ancient temples to timeless traditions,
          DevYatra helps you explore the spiritual heart
          of Bharat with knowledge, devotion, and technology.

          </p>




          {/* Buttons */}

          <div className="
          mt-10
          flex
          flex-col
          justify-center
          gap-5

          sm:flex-row
          ">


          <motion.div
          whileHover={{
            scale:1.05
          }}
          >

          <Link

          to="/explore"

          className="
          flex
          items-center
          justify-center
          gap-2
          rounded-full
          bg-gradient-to-r
          from-amber-400
          to-orange-500
          px-8
          py-4
          font-semibold
          text-black
          "

          >

          Explore DevYatra

          <ArrowRight size={20}/>

          </Link>

          </motion.div>




          <motion.div

          whileHover={{
            scale:1.05
          }}

          >

          <Link

          to="/temples"

          className="
          rounded-full
          border
          border-white/20
          px-8
          py-4
          font-semibold
          text-white
          transition
          hover:border-amber-400
          hover:text-amber-300
          "

          >

          Discover Temples

          </Link>


          </motion.div>


          </div>



        </motion.div>


      </div>


    </section>

  );

};


export default AboutCTA;