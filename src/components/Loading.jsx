import React from "react";
import { ScaleLoader } from "react-spinners";

export default function Loading() {
  return (
    <section className="flex justify-center mt-10 h-screen">
      <ScaleLoader color="teal" />
    </section>
  );
}
