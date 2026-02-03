import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

let images = [ 
    "https://www.ucom.am/storage/files/5g-sc-2-web-2.jpg-2720x_-quality(75)-webp(80)-o(jpg).webp?token=a648c506519f8f3c453ac0cc55f77c1f",
    "https://www.ucom.am/storage/files/101.png-2720x_-quality(75)-webp(80)-o(png).webp?token=9d346b46b4f2aa64c0b6b2b7f897a6b2",
    "https://www.ucom.am/storage/files/digital-banner-screens-01.png-2720x_-quality(75)-webp(80)-o(png).webp?token=77fecb9576947ef2fc126c2ed5c69d02",
    "https://www.ucom.am/storage/files/utravel-2720x1080-arm.jpg-2720x_-quality(75)-webp(80)-o(jpg).webp?token=713349e5b28ffb3d365c958ce0d62b56",
    "https://www.ucom.am/storage/files/wi-fi7-04.png-2720x_-quality(75)-webp(80)-o(png).webp?token=eaa4c8a33ad29dbe26175b248e1cc92e",
];

function FirstSlider() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      loop
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      className="
        w-[95%]
        h-[220px]
        sm:h-[300px]
        md:h-[380px]
        lg:h-[500px]
        mt-5
        sm:mt-6
        rounded-2xl
        lg:rounded-[50px]
        overflow-hidden
      "
    >
      {images.map((img, index) => (
        <SwiperSlide key={index}>
          <img
            src={img}
            alt={`Slide-${index + 1}`}
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default FirstSlider;
