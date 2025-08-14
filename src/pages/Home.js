import Navbar from "../components/nav";
import Bestseller from "../components/Home/bestseller";
import { Banner, BannerStore } from "../components/Home/banner";
import { ShareToFloomText } from "../components/Home/sharetofloomtext";
import Media from "../components/Home/media";
import Footer from "../components/footer";
import Benefit from "../components/Home/benefits";
import CustomFlower from "../components/Home/customflower";
import MoreQuestion from "../components/Home/morequestions";
const Home = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <Bestseller />
      <BannerStore />
      <ShareToFloomText />
      <Media />
      <Benefit />
      <CustomFlower />
      <MoreQuestion />
      <Footer />
    </div>
  );
};

export default Home;
