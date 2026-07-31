import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPinned } from "lucide-react";

const FestivalCTA = () => {
  return (
    <section className="relative overflow-hidden py-24 px-5">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#070B1A] via-[#111827] to-[#1B0F05]" />

      {/* Glow */}
      <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-400/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px]" />

      {/* Floating circles */}
      <div className="absolute top-20 left-20 h-3 w-3 rounded-full bg-yellow-400 animate-ping" />
      <div className="absolute bottom-20 right-24 h-4 w-4 rounded-full bg-orange-400 animate-pulse" />

      <div className="relative max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="rounded-[36px] border border-yellow-500/20 bg-white/5 backdrop-blur-xl p-8 sm:p-12 lg:p-16"
        >

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left */}
            <div>

              <span className="inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-500/10 px-4 py-2 text-sm text-yellow-300">
                ✨ Discover India's Living Traditions
              </span>

              <h2 className="mt-6 text-4xl md:text-5xl xl:text-6xl font-bold leading-tight text-white">
                Every Festival
                <span className="block bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-500 bg-clip-text text-transparent">
                  Begins With A Journey
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-gray-300 leading-8">
                Explore thousands of festivals, sacred temples,
                pilgrimage routes and timeless traditions from every
                corner of Bharat. Start planning your next spiritual
                experience today.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  to="/explore"
                  className="group flex items-center gap-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 px-7 py-4 font-semibold text-black transition hover:scale-105"
                >
                  Explore Destinations
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/Temples"
                  className="rounded-xl border border-white/20 px-7 py-4 font-medium text-white transition hover:border-yellow-400 hover:bg-white/10"
                >
                  Temples
                </Link>

              </div>

            </div>

            {/* Right */}
            <div className="grid gap-5">

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-black/30 p-6"
              >
                <MapPinned className="text-yellow-400" size={34} />
                <h3 className="mt-4 text-xl font-semibold text-white">
                  500+ Sacred Destinations
                </h3>
                <p className="mt-2 text-gray-400">
                  Temples, Jyotirlingas, Shakti Peethas and spiritual
                  places across India.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-black/30 p-6"
              >
                <CalendarDays className="text-yellow-400" size={34} />
                <h3 className="mt-4 text-xl font-semibold text-white">
                  Festivals All Year Round
                </h3>
                <p className="mt-2 text-gray-400">
                  Never miss an important celebration with the complete
                  Hindu festival calendar.
                </p>
              </motion.div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default FestivalCTA;