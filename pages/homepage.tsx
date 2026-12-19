import { CategoriesCarousel } from "components/categorys/carousel/CategoriesCarousel.component";
import { BannerHomepage } from "components/homepage/banner/bannerHomepage.component";
import { Productslist } from "components/products/User/list/productsListUser.component";
import { Header } from "components/shared/header/header.component";
import { ListAllCategorys } from "hooks/categorys/categorys.hooks";
import { ListAllproducts } from "hooks/products/products.hooks";
import { useState } from "react";
import "tailwindcss";
function Homepage() {
  const { data: products = [] } = ListAllproducts();
  const { data: brands = [] } = ListAllCategorys();

  const [selectedcategory, setselectedcategory] = useState(null);

  const filteredproducts =
    selectedcategory === null
      ? products
      : products.filter((p) => p.categoria.id === selectedcategory);

  return (
    <div className="bg-gray-100 min-h-dvh scrollbar-none overflow-auto">
      <Header />

      <main className="w-full max-w-7xl mx-auto  flex flex-col gap-2">
        <BannerHomepage />

        <CategoriesCarousel
          categorys={brands}
          onselectcategory={setselectedcategory}
          selectedcategory={selectedcategory}
        />

        <Productslist products={filteredproducts} />
      </main>
    </div>
  );
}

export default Homepage;
