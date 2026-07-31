import { motion } from "framer-motion";

import {
  MapPin,
  Mail
} from "lucide-react";

import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaTwitter
} from "react-icons/fa";



const Footer = () => {


  const socialIcons = [
    FaInstagram,
    FaFacebook,
    FaYoutube,
    FaTwitter
  ];



  return (

    <footer

      className="
      relative
      bg-[#050B18]
      pt-20
      overflow-hidden
      "

    >


      {/* GOLDEN GLOW */}

      <div

        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[250px]
        bg-[#D4AF37]/20
        blur-[120px]
        rounded-full
        "

      />





      <div

        className="
        relative
        max-w-7xl
        mx-auto
        px-6
        "

      >



        <div

          className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-12
          pb-16
          "

        >




          {/* BRAND */}


          <div>


            <div

              className="
              flex
              items-center
              gap-3
              "

            >


              <div

                className="
                w-12
                h-12
                rounded-full
                bg-[#D4AF37]
                flex
                items-center
                justify-center
                text-[#071A33]
                text-xl
                font-bold
                "

              >

                ॐ

              </div>



              <div>


                <h2

                  className="
                  text-2xl
                  font-bold
                  text-white
                  "

                >

                  DevYatra

                </h2>



                <p

                  className="
                  text-sm
                  text-white/50
                  "

                >

                  Sacred Heritage Of Bharat

                </p>


              </div>


            </div>





            <p

              className="
              mt-6
              text-white/60
              leading-7
              "

            >

              Discover India's ancient temples, festivals and
              spiritual destinations through a premium digital
              heritage experience.

            </p>






            {/* SOCIAL ICONS */}


            <div

              className="
              flex
              gap-4
              mt-6
              "

            >


              {
                socialIcons.map((Icon,index)=>(


                  <motion.div

                    key={index}

                    whileHover={{
                      y:-5,
                      scale:1.1
                    }}

                    className="
                    w-10
                    h-10
                    rounded-full
                    bg-white/10
                    flex
                    items-center
                    justify-center
                    text-white
                    hover:text-[#D4AF37]
                    transition
                    cursor-pointer
                    "

                  >

                    <Icon size={18}/>


                  </motion.div>


                ))
              }


            </div>


          </div>







          {/* EXPLORE */}



          <div>


            <h3

              className="
              text-[#D4AF37]
              font-semibold
              mb-5
              "

            >

              Explore

            </h3>



            <ul

              className="
              space-y-3
              text-white/60
              "

            >

              <li className="hover:text-[#D4AF37] transition">
                Temples
              </li>

              <li className="hover:text-[#D4AF37] transition">
                Festivals
              </li>

              <li className="hover:text-[#D4AF37] transition">
                Pilgrimage Routes
              </li>

              <li className="hover:text-[#D4AF37] transition">
                Heritage Places
              </li>

            </ul>


          </div>








          {/* POPULAR PLACES */}



          <div>


            <h3

              className="
              text-[#D4AF37]
              font-semibold
              mb-5
              "

            >

              Popular

            </h3>




            <ul

              className="
              space-y-3
              text-white/60
              "

            >

              <li className="hover:text-[#D4AF37] transition">
                Ayodhya
              </li>

              <li className="hover:text-[#D4AF37] transition">
                Varanasi
              </li>

              <li className="hover:text-[#D4AF37] transition">
                Kedarnath
              </li>

              <li className="hover:text-[#D4AF37] transition">
                Rameshwaram
              </li>


            </ul>


          </div>







          {/* CONTACT */}



          <div>


            <h3

              className="
              text-[#D4AF37]
              font-semibold
              mb-5
              "

            >

              Contact

            </h3>




            <div

              className="
              space-y-5
              text-white/60
              "

            >



              <div

                className="
                flex
                items-center
                gap-3
                "

              >

                <MapPin size={18}/>

                India

              </div>





              <div

                className="
                flex
                items-center
                gap-3
                "

              >

                <Mail size={18}/>

                hello@devyatra.com

              </div>



            </div>


          </div>



        </div>







        {/* COPYRIGHT */}



        <div

          className="
          border-t
          border-white/10
          py-6
          text-center
          text-white/50
          text-sm
          "

        >

          © 2026 DevYatra. All Rights Reserved.

        </div>




      </div>



    </footer>

  );

};


export default Footer;