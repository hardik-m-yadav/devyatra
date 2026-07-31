import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";

import Home from "../pages/Home";
import Explore from "../pages/Explore";
import NotFound from "../pages/NotFound";
import Destinations from "../pages/destinations/Destinations";
import DestinationDetails from "../pages/destinations/DestinationDetails";
import FestivalExplorer from "../pages/festivals/FestivalExplorer";
import FestivalDetails from "../pages/festivals/FestivalDetails";
import Festivals from "../pages/festivals/Festivals";
import Temples from "../pages/temples/Temples";
import TempleDetails from "../pages/temples/TempleDetails";
import About from "../pages/About";
import Contact from "../pages/contact/Contact";

const AppRoutes = () => {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route path="/" element={<Home />} />

        <Route 
          path="/explore" 
          element={<Explore />} 
        />

        <Route 
          path="*" 
          element={<NotFound />} 
        />


       <Route
        path="/destinations"
        element={<Destinations/>}
      />

      <Route
        path="/destinations/:slug"
        element={<DestinationDetails/>}
      />



       <Route
        path="/festivals"
        element={<Festivals/>}
      />


       <Route
        path="/festivals/:slug"
        element={<FestivalDetails/>}
      />



       <Route
        path="/temples"
        element={<Temples/>}
      />


      <Route path="/temples/:slug" element={<TempleDetails/>} />





       <Route
        path="/about"
        element={<About/>}
      />


      <Route
        path="/contact"
        element={<Contact/>}
      />




      </Route>

    </Routes>
  );
};

export default AppRoutes;