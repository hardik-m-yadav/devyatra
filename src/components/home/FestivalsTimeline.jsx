import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const festivals = [
  {
    id: 1,
    name: "Maha Shivratri",
    month: "February / March",
    place: "Across India",
    description:
      "A sacred night dedicated to Lord Shiva with prayers, fasting, temple celebrations and spiritual awakening.",
    image:
      "https://images.unsplash.com/photo-1668344500552-0bc310ed3a96?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2hpdnJhdHJpfGVufDB8fDB8fHww",
    align: "left",
    color: "from-blue-950/90 via-slate-900/70 to-transparent",
  },
  {
    id: 2,
    name: "Holi",
    month: "March",
    place: "Mathura • Vrindavan",
    description:
      "India's festival of colours celebrating love, joy and the arrival of spring.",
    image:
      "https://images.unsplash.com/photo-1617184003170-1f266c325ff3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG9saXxlbnwwfHwwfHx8MA%3D%3D",
    align: "right",
    color: "from-pink-900/80 via-purple-900/60 to-transparent",
  },
  {
    id: 3,
    name: "Rath Yatra",
    month: "June / July",
    place: "Puri, Odisha",
    description:
      "The grand chariot festival of Lord Jagannath, Balabhadra and Subhadra attracting millions of devotees.",
    image:
      "https://images.unsplash.com/photo-1687672736895-d8554fe8a0f8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmF0aCUyMHlhdHJhfGVufDB8fDB8fHww",
    align: "left",
    color: "from-amber-950/90 via-orange-900/70 to-transparent",
  },
  {
    id: 4,
    name: "Janam ashtami",
    month: "August",
    place: "Mathura",
    description:
      "Celebrating the birth of Lord Krishna with devotional songs, dance and midnight prayers.",
    image:
      "https://images.unsplash.com/photo-1657020441669-10a9c43b667e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGphbm1hc2h0YW1pfGVufDB8fDB8fHww",
    align: "right",
    color: "from-indigo-950/90 via-blue-900/70 to-transparent",
  },
  {
    id: 5,
    name: "Navratri",
    month: "September / October",
    place: "Gujarat",
    description:
      "Nine nights of devotion to Goddess Durga celebrated with Garba, Dandiya and vibrant traditions.",
    image:
      "https://images.unsplash.com/photo-1602772576751-f90059b6a8ff?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmF2cmF0cml8ZW58MHx8MHx8fDA%3D",
    align: "left",
    color: "from-red-950/90 via-orange-900/70 to-transparent",
  },
  {
    id: 6,
    name: "Diwali",
    month: "October / November",
    place: "Across India",
    description:
      "The Festival of Lights symbolizing the victory of light over darkness and good over evil.",
    image:
      "https://images.unsplash.com/photo-1577083753695-e010191bacb5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGl3YWxpfGVufDB8fDB8fHww",
    align: "right",
    color: "from-yellow-900/90 via-amber-900/70 to-transparent",
  },
];

const FestivalsTimeline = () => {
  return (
    <section className="relative py-28 bg-[#071A33] overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[#D4AF37]/10 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37] text-sm mb-5">
            Festivals of Bharat
          </p>

          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#FFF8E7]">
            Celebrate India's
            <span className="text-[#D4AF37]"> Living Traditions</span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-[#B8C7DD] text-lg">
            Discover the festivals that unite millions through devotion,
            culture, music, dance and timeless traditions.
          </p>
        </motion.div>

        <div className="absolute hidden lg:block left-1/2 top-56 bottom-10 w-[2px] bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/40 to-transparent -translate-x-1/2" />

        <div className="space-y-20">
          {festivals.map((festival, index) => (
            <motion.div
              key={festival.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex ${
                festival.align === "right"
                  ? "lg:justify-end"
                  : "lg:justify-start"
              }`}
            >
              <div className="w-full lg:w-[48%] group relative rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src={festival.image}
                  alt={festival.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div
                  className={`absolute inset-0 bg-gradient-to-r ${festival.color}`}
                />

                <div className="absolute inset-0 bg-black/20" />

                <div className="relative p-10 md:p-14 min-h-[430px] flex flex-col justify-end text-white">

                  <div className="flex flex-wrap gap-4 mb-6">

                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                      <Calendar size={16} />
                      {festival.month}
                    </div>

                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                      <MapPin size={16} />
                      {festival.place}
                    </div>

                  </div>

                  <h3 className="text-4xl md:text-5xl font-serif font-bold">
                    {festival.name}
                  </h3>

                  <p className="mt-6 text-white/85 leading-8 max-w-xl">
                    {festival.description}
                  </p>

                  <button className="mt-8 flex items-center gap-3 w-fit px-7 py-3 rounded-full bg-[#D4AF37] text-[#071A33] font-semibold hover:scale-105 transition">
                    <Link to="festivals">
                      Explore Festival
                    </Link>
                  
                    <ArrowRight size={18} />
                  </button>

                </div>
              </div>

              <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#D4AF37] border-4 border-[#071A33]" />

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FestivalsTimeline;