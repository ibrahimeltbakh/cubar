import React from "react";
import Benefit from "./Benefit";
import { v4 as uuid4 } from "uuid";
export default function StoreBenefits() {
  const benefits = [
    {
      icon: "SVGRepo_iconCarrier.svg",
      title: "دعم 24/7",
      text: "تواصل معنا في اي وقت",
    },
    {
      icon: "SVGRepo_iconCarrier (1).svg",
      title: "إرجاع خلال 30 يومًا",
      text: "لتبديل او ارجاع المنتجات",
    },
    {
      icon: "credit-card-payment-method-svgrepo-com(1) 1.svg",
      title: "دفع أمن",
      text: "بطاقات الدفع المقبولة",
    },
    {
      icon: "truck-svgrepo-com 1.svg",
      title: "توصيل مجاني",
      text: "لجميع الطلبات التي تزيد عن 500 جنيه",
    },
  ];
  return (
    <section
      dir="rtl"
      className="container my-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-8 sm:py-12 lg:py-16">
      {benefits.map((benefit) => (
        <Benefit key={uuid4()} benefit={benefit} />
      ))}
    </section>
  );
}
