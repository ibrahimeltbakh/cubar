import React from "react";

export default function Error({ error }) {
  return (
    <section className="flex justify-center items-center h-screen">
      <h1 className="text-center text-2xl font-bold text-red-900 ">
        {error.message}
      </h1>
    </section>
  );
}
