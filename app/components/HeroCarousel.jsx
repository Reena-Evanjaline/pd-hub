'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const SLIDES = [
  { image: '/images/banner-1.png', alt: 'Banner 1' },
  { image: '/images/banner-2.png', alt: 'Banner 2' },
  { image: '/images/banner-3.png', alt: 'Banner 3' },
  { image: '/images/banner-4.png', alt: 'Banner 4' },
];

export default function HeroCarousel() {
  return (
    <section className="relative w-full">
      <Swiper
        className="hero-swiper"
        modules={[Autoplay, Pagination]}
        loop
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        speed={900}
      >
        {SLIDES.map((s, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative h-[520px] sm:h-[600px] w-full overflow-hidden">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                priority={idx === 0}
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .hero-swiper .swiper-pagination {
          bottom: 18px !important;
        }
        .hero-swiper .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          opacity: 0.6;
          background: rgba(255, 255, 255, 0.75);
        }
        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: rgb(16, 185, 129); /* emerald */
          width: 28px;
          border-radius: 9999px;
        }
      `}</style>
    </section>
  );
}
