import FestivalCalendar from "./FestivalCalendar";
import FestivalCategories from "./FestivalCategories";
import FestivalCTA from "./FestivalCTA";
import FestivalExplorer from "./FestivalExplorer";
import FestivalHero from "./FestivalHero";
import FestivalMap from "./FestivalMap";
import UpcomingFestivals from "./UpcomingFestivals";

const Festivals = () => {
  return (
    <div className="bg-[#050816] min-h-screen">
      <FestivalHero />

      <UpcomingFestivals />

      <FestivalCalendar/>

      <FestivalCategories/>

      <FestivalMap/>

      <FestivalExplorer />

     <FestivalCTA/> 

    </div>
  );
};

export default Festivals;
