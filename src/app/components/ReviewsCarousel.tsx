"use client";

import Image from "next/image";

import Review1 from "@/assets/Review1.png";
import Review2 from "@/assets/Review2.png";
import Review3 from "@/assets/Review3.png";
import Review4 from "@/assets/Review4.png";
import Review5 from "@/assets/Review5.png";

const reviews = [
  { src: Review1, alt: "Customer review 1" },
  { src: Review2, alt: "Customer review 2" },
  { src: Review3, alt: "Customer review 3" },
  { src: Review4, alt: "Customer review 4" },
  { src: Review5, alt: "Customer review 5" },
];

export default function ReviewsCarousel() {
  // Duplicate the images for seamless infinite loop
  const allReviews = [...reviews, ...reviews];

  return (
    <section className="scroll-mt-24">
      <h2 className="text-xl font-semibold">What Our Clients Say</h2>
      <p className="mt-1 text-sm text-neutral-600">
        Real reviews from our valued clients
      </p>

      <div className="mt-6 overflow-hidden">
        <div
          className="flex gap-4 w-max"
          style={{ animation: "scroll 55s linear infinite" }}
        >
          {allReviews.map((review, idx) => (
            <div key={idx} className="flex-shrink-0">
              <Image
                src={review.src}
                alt={review.alt}
                width={560}
                height={280}
                loading="lazy"
                className="h-auto w-[480px] rounded-xl shadow-md md:w-[560px]"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
