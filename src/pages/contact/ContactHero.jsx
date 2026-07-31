import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";


const ContactHero = () => {

  return (

    <section className="
    relative
    overflow-hidden
    bg-[#050816]
    py-20
    sm:py-24
    lg:py-32
    ">


      {/* Background Glow */}

      <div className="
      absolute
      left-1/2
      top-1/3
      h-64
      w-64
      -translate-x-1/2
      rounded-full
      bg-amber-500/10
      blur-[100px]

      sm:h-80
      sm:w-80
      lg:h-[450px]
      lg:w-[450px]
      " />


      <div className="
      absolute
      inset-0
      bg-gradient-to-b
      from-[#050816]
      via-[#050816]/90
      to-[#050816]
      " />


      <div className="
      relative
      mx-auto
      max-w-7xl
      px-5

      sm:px-6
      lg:px-8
      ">


        <div className="
        grid
        grid-cols-1
        items-center
        gap-12

        lg:grid-cols-2
        lg:gap-16
        ">



          {/* LEFT CONTENT */}

          <motion.div

          initial={{
            opacity:0,
            y:30
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:.7
          }}

          className="
          text-center
          lg:text-left
          "

          >


            <div className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-amber-400/30
            bg-amber-400/10
            px-4
            py-2
            text-xs
            text-amber-300

            sm:text-sm
            mt-10
            ">

              <Sparkles size={15}/>

              Contact DevYatra

            </div>



            <h1 className="
            mt-6
            text-3xl
            font-bold
            leading-tight
            text-white

            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            xl:text-7xl
            ">


            Connect With

            <span className="
            block
            bg-gradient-to-r
            from-amber-300
            to-orange-500
            bg-clip-text
            text-transparent
            ">

            India's Heritage

            </span>


            </h1>



            <p className="
            mx-auto
            mt-5
            max-w-xl
            text-sm
            leading-7
            text-gray-400

            sm:text-base
            md:text-lg
            lg:mx-0
            ">

            Have questions about temples,
            festivals, pilgrimage routes,
            or DevYatra services?

            Our team is always ready
            to guide your spiritual journey.

            </p>




            <div className="
            mt-8
            flex
            flex-col
            gap-4

            sm:flex-row
            sm:justify-center
            lg:justify-start
            ">


              <Link
              to="/contact"
              className="
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-full
              bg-gradient-to-r
              from-amber-400
              to-orange-500
              px-7
              py-3.5
              text-sm
              font-semibold
              text-black
              transition
              hover:scale-105

              sm:w-auto
              sm:text-base
              "
              >

              Contact Us

              <ArrowRight size={18}/>

              </Link>




              <Link
              to="/temples"
              className="
              flex
              w-full
              items-center
              justify-center
              rounded-full
              border
              border-white/20
              px-7
              py-3.5
              text-sm
              font-semibold
              text-white
              transition
              hover:border-amber-400
              hover:text-amber-300

              sm:w-auto
              sm:text-base
              "
              >

              Explore Temples

              </Link>


            </div>


          </motion.div>







          {/* RIGHT CARD */}


          <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:.8
          }}

          className="
          flex
          justify-center
          "

          >



            <div className="
            w-full
            max-w-sm

            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-5
            backdrop-blur-xl

            sm:p-7
            ">



              <div className="
              rounded-3xl
              bg-black/20
              p-5

              sm:p-7
              ">


                <div className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-gradient-to-br
                from-amber-400
                to-orange-500

                sm:h-24
                sm:w-24
                ">


                  <MapPin
                  className="text-black"
                  size={38}
                  />

                </div>



                <h2 className="
                mt-6
                text-center
                text-2xl
                font-bold
                text-white

                sm:text-3xl
                ">

                We Are Here

                </h2>



                <p className="
                mt-3
                text-center
                text-sm
                leading-6
                text-gray-400
                ">

                Helping you discover
                India's sacred heritage.

                </p>




                <div className="
                mt-6
                space-y-3
                ">



                  <ContactItem
                  icon={Mail}
                  text="support@devyatra.com"
                  />

                  <ContactItem
                  icon={Phone}
                  text="+91 XXXXX XXXXX"
                  />

                  <ContactItem
                  icon={MapPin}
                  text="India"
                  />


                </div>


              </div>


            </div>


          </motion.div>


        </div>


      </div>


    </section>

  );

};



const ContactItem = ({
icon:Icon,
text
}) => {

return (

<div className="
flex
items-center
gap-3
rounded-xl
bg-white/5
p-3

sm:p-4
">


<Icon
size={20}
className="text-amber-400"
/>


<p className="
break-all
text-xs
text-gray-300

sm:text-sm
">

{text}

</p>


</div>

)

}


export default ContactHero;