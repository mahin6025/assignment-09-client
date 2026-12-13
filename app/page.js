import Hero from "./components/Hero";
import PromoBanner from "./components/PromoBanner";
import Newsletter from "./components/Newsletter";
import PizzaCategories from "./components/PizzaCategories";
import RecentMenu from "./components/RecentMenu";



export default function Home() {
  return (
    <div >
    <Hero />
  <Newsletter />
    <RecentMenu/>
  <PizzaCategories />

    <PromoBanner />
  
    </div>
  );
}
