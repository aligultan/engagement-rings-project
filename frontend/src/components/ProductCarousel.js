'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import ProductCard from './ProductCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ProductCarousel = ({ products }) => {
  return (
    <div className="relative w-full">
      {/* LEFT ARROW */}
      <button
        className="custom-prev absolute -left-6 top-[40%] -translate-y-1/2 z-30 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all border border-gray-200"
        aria-label="Previous"
      >
        <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Carousel - Padding azaltıldı */}
      <div className="px-0">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            prevEl: '.custom-prev',
            nextEl: '.custom-next',
          }}
          pagination={{
            clickable: true,
            el: '.custom-pagination',
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
          className="product-swiper"
        >
          {products.map((product, index) => (
            <SwiperSlide key={index}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* RIGHT ARROW */}
      <button
        className="custom-next absolute -right-6 top-[40%] -translate-y-1/2 z-30 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all border border-gray-200"
        aria-label="Next"
      >
        <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Pagination */}
      <div className="custom-pagination mt-8"></div>

      <style jsx global>{`
        .product-swiper {
          padding: 20px 0 60px 0;
        }

        .custom-pagination {
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        .custom-pagination .swiper-pagination-bullet {
          background: #D1D5DB;
          opacity: 1;
          width: 10px;
          height: 10px;
          margin: 0;
          cursor: pointer;
          transition: all 0.3s;
        }

        .custom-pagination .swiper-pagination-bullet-active {
          background: #1F2937;
        }
      `}</style>
    </div>
  );
};

export default ProductCarousel;