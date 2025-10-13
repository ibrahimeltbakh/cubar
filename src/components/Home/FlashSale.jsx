import React from "react";

import products from "../ProductsForTest";
import { v4 as uuid4 } from "uuid";
import ProductOnSale from "./../Cards/Home/productOnSale";

export default function FlashSale() {
  let newProducts = [];
  newProducts.push(products[0], products[1]);

  return (
    <section
      dir="rtl"
      className="container py-8 sm:py-12 lg:py-16 flex flex-col lg:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8  bg-[var(--main-color)] rounded-3xl">
      <div className="flex flex-col justify-center gap-3 sm:gap-4 lg:gap-5 w-full lg:w-1/4 text-white text-center lg:text-right">
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
          عروض لفترة محدودة
        </h3>
        <p className="text-xs sm:text-sm font-normal leading-relaxed">
          اغتنم الفرصة الآن واحصل على خصومات هائلة على تشكيلتنا المختارة من
          الأثاث العصري والكلاسيكي. الكمية محدودة، والوقت ينفد بسرعة!
        </p>
        <p
          dir="ltr"
          className="font-bold text-xl sm:text-2xl lg:text-3xl text-center w-full">
          05 : 42 : 19 : 54
        </p>
      </div>
      <div
        dir="ltr"
        className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-3/4 justify-center items-center">
        {newProducts.map((product) => (
          <ProductOnSale product={product} key={uuid4()} />
        ))}
      </div>
    </section>
  );
}
