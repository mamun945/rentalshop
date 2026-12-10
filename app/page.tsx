
import BannerPage from "./components/home/banner";
import HomeCategoriesPage from "./components/home/Categories";
import CustomerReviewPage from "./components/home/CustomerReview";
import FooterPage from "./components/home/Footer";
import HomeHowitworksPage from "./components/home/Howitworks";
import HomeRecentlyEquipmentPage from "./components/home/RecentlyEquipment";
import HomesixproductPage from "./components/home/sixproduct";

export const instant = false;

export default function Home() {
  return (
    <div>
       <BannerPage></BannerPage>
       <HomesixproductPage></HomesixproductPage>
       <HomeCategoriesPage></HomeCategoriesPage>
       <CustomerReviewPage></CustomerReviewPage>
       <HomeRecentlyEquipmentPage></HomeRecentlyEquipmentPage>
       <HomeHowitworksPage></HomeHowitworksPage>
       <FooterPage></FooterPage>
    </div>
  );
}
