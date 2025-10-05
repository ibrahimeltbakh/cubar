import React from "react";

export default function Benefit({ benefit }) {
  return (
    <section className="flex items-center gap-4">
      <img src={benefit.icon} alt={benefit.title} className="w-16 h-16" />
      <div className="flex flex-col">
        <h3 className="font-bold text-xl ">{benefit.title}</h3>
        <p className="text-sm font-normal">{benefit.text}</p>
      </div>
    </section>
  );
}
