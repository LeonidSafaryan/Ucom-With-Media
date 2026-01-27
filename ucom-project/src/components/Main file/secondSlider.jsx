import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
const products = [
    "https://www.ucom.am/storage/files/honorx7d-arm.png-650x_-quality(75)-webp(80)-o(png).webp?token=c0fa9d36ff4cddff30fddb48ec6559e1",
    "https://www.ucom.am/storage/files/apple-watch-eshop-mobile-arm.jpg-650x_-quality(75)-webp(80)-o(jpg).webp?token=78d89c0a8131c257c8ad48f33f623538",
    "https://www.ucom.am/storage/files/ucoin-web-650x920-arm-1.png-650x_-quality(75)-webp(80)-o(png).webp?token=d7bd44ce8cd1aa89ccc41824e4fc10a5",
    "https://www.ucom.am/storage/files/airpods-eshop-mobile-arm.jpg-650x_-quality(75)-webp(80)-o(jpg).webp?token=126eee14aae30692c93b574b7f8c5824",
    "https://www.ucom.am/storage/files/macbook-pro-eshop-mobile-arm-1.jpg-650x_-quality(75)-webp(80)-o(jpg).webp?token=d601fbf80e581961cd76b4436b317afa",
];

export default function ProductSlider() {
  return (
    <div className="h-[434px] ml-5 mt-[75px]">
      <Swiper
        className="section1"
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 }, 
        }}
      >
        {products.map((products,) => (
          <SwiperSlide key={products.id}>
            <div className="w-[323px] h-full flex flex-col rounded-[50px]">
              <img src={products} alt={products.name}  className='w-full h-full object-contain rounded-[50px]'/>
              <h3>{products.name}</h3>
              <p>{products.price}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}