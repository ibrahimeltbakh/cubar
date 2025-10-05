import React from "react";
import { IoStar } from "react-icons/io5";
import { v4 as uuid4 } from "uuid";

export default function Review({ review }) {
  console.log(review);
  return (
    <section
      dir="rtl"
      className="flex  justify-between gap-12 flex-col p-12 rounded-xl bg-white   ">
      <div className="flex items-center gap-1  ">
        {Array.from({ length: review.count || 0 }).map(() => (
          <span key={uuid4()} className="text-[var(--main-color)] text-sm">
            <IoStar className="w-4 h-4" />
          </span>
        ))}
      </div>
      <div>
        <p className="font-normal text-lg ">{`"${review.text}"`}</p>
      </div>

      <div className="flex items-center gap-3 ">
        <div className="flex justify-center items-center w-14 h-14 ">
          <img
            src={review.imgSrc}
            className=" max-h-full max-w-full rounded-full "
            alt={review.name}
          />
        </div>
        <div>
          <h3 className="font-bold text-lg ">{review.name}</h3>
          <p className="font-normal text-sm text-[#8C91A2] ">{review.job}</p>
        </div>
      </div>
    </section>
  );
}
