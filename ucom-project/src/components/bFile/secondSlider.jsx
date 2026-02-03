import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
const objects = [
    {
        img: "https://www.ucom.am/storage/files/person-with-phone.png-1110x_-quality(75)-webp(80)-o(png).webp?token=f2633f1323c4317d65e4ef741768ab67",
        name: "Սակագնային պլաններ",
    },
    {
        img: "https://www.ucom.am/storage/files/11111.png-650x_-quality(75)-webp(80)-o(png).webp?token=f6de4b1fcd83868412cfcd32eb73b964",
        name: "Ֆիքսված ինտերնետ",
    },
    {
        img: "https://www.ucom.am/storage/files/voffice_1.png-650x_-quality(75)-webp(80)-o(png).webp?token=48da1492bb34fe5e7559ed84024e5777",
        name: "vOffice",
    },
    {
        img: "https://www.ucom.am/storage/files/vpc1320x770-15.png-650x_-quality(75)-webp(80)-o(png).webp?token=d8195116b96b1c8c9848a74b2c5a5ece",
        name: "VPS",
    },
    {
        img: "https://www.ucom.am/storage/files/news-arm.jpg-650x_-quality(75)-webp(80)-o(jpg).webp?token=30295f9e4760221cadce0ee7171b9dab",
        name: "Նորություններ",
    },
    {
        img: "https://www.ucom.am/storage/files/wi-fi7-650x540-arm.png-1110x_-quality(75)-webp(80)-o(png).webp?token=bf1bb64720a5f8586ec159e08924b0e4",
        name: "WiFiaaS"
    }
];

export default function SecondSlider() {
    return (
        <div className="
      mt-10
      sm:mt-16
      px-4
      lg:px-0
    ">
            <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={20}
                slidesPerView={3}
            >
                {objects.map((item, index) => (
                    <SwiperSlide key={index} className="flex justify-center">
                        <div className="
      w-[400px]
      sm:w-[320px]
      md:w-[360px]
      lg:w-[383px]
      h-[320px]
      sm:h-[360px]
      md:h-[400px]
      lg:h-[434px]
      rounded-2xl
      lg:rounded-[50px]
      overflow-hidden
      flex
      flex-col
      justify-end
    "
                        >
                            <div className="flex-1 flex items-center justify-center">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                            <p className="h-[56px] flex items-center justify-center text-lg font-semibold bg-white/80 backdrop-blur-sm">
                                {item.name}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}

            </Swiper>
        </div>
    );
}
