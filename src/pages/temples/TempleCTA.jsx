import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";


function TempleCTA() {
  return (
    <section
      className="
      relative
      py-24
      overflow-hidden
      bg-[#050816]
      "
    >

      {/* Background Glow */}

      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[450px]
        h-[450px]
        bg-amber-400/20
        blur-[140px]
        rounded-full
        "
      />

      <div
        className="
        absolute
        bottom-0
        right-0
        w-[300px]
        h-[300px]
        bg-orange-500/20
        blur-[120px]
        rounded-full
        "
      />


      <div
        className="
        relative
        max-w-6xl
        mx-auto
        px-6
        "
      >

        <motion.div

          initial={{
            opacity: 0,
            y: 40
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            duration: 0.7
          }}

          className="
          rounded-[2.5rem]
          border
          border-amber-400/20
          bg-white/5
          backdrop-blur-xl
          p-8
          sm:p-12
          text-center
          "

        >


          {/* Floating Icon */}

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
            w-16
            h-16
            rounded-full
            bg-amber-400/20
            flex
            items-center
            justify-center
            text-amber-400
            mb-6
            "

          >

            <CalendarDays size={32}/>

          </motion.div>



          {/* Label */}

          <p
            className="
            flex
            justify-center
            items-center
            gap-2
            text-amber-400
            uppercase
            tracking-[0.3em]
            text-xs
            sm:text-sm
            "
          >

            <Sparkles size={15}/>

            Festivals of Bharat

          </p>



          {/* Heading */}

          <h2
            className="
            mt-5
            text-3xl
            sm:text-4xl
            lg:text-5xl
            font-bold
            text-white
            leading-tight
            "
          >

            Experience India's Sacred Celebrations

          </h2>



          {/* Description */}

          <p
            className="
            mt-5
            max-w-2xl
            mx-auto
            text-slate-300
            text-sm
            sm:text-base
            leading-relaxed
            "
          >

            Discover the festivals, rituals and traditions
            that bring India's ancient temples to life.
            Learn about celebrations, timings and cultural
            significance.

          </p>



          {/* Button */}

          <div
            className="
            mt-10
            flex
            justify-center
            "
          >

            <Link to="/festivals">

              <button

                className="
                group
                flex
                items-center
                gap-3
                px-8
                py-4
                rounded-full
                bg-amber-400
                text-black
                font-semibold
                hover:bg-amber-300
                transition
                shadow-lg
                "

              >

                Explore Festivals


                <ArrowRight

                  size={20}

                  className="
                  group-hover:translate-x-1
                  transition
                  "

                />

              </button>

            </Link>


          </div>


        </motion.div>


      </div>


    </section>
  );
}


export default TempleCTA;