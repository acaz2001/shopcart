import HomeBanner from "@/components/banner/HomeBanner";
import HomeCategories from "@/components/frontend/HomeCategories";
import ShopByBrands from "@/components/frontend/ShopByBrands";
import ProductGrid from "@/components/product/ProductGrid";
import LatestBlog from "../../components/blog/LatestBlog"
import { Button } from "@/components/ui/button";
import { getCategories } from "@/sanity/queries";
import Image from "next/image";

export default async function Home() {
  const categories = await getCategories(1);
  console.log("Categories",categories)
  return (
    <div className="">
      <main className="text-2xl max-w-[1650px] mx-auto px-5">
        <HomeBanner/>
        <ProductGrid />
        {/*<HomeCategories categories={categories}/>*/}
        <ShopByBrands/>
        <LatestBlog/>
        {/* */}
      </main>
    </div>
  );
}
