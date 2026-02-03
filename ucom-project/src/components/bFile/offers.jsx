import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay } from 'swiper/modules';

function Offers() {
    const offers = [
        {
            title: "BUSINESS Basic",
            price: "2800 ֏",
            description: ["Ավելին"],
            details: [
                { icon: 'https://www.ucom.am/storage/files/internet.svg', text: '20 ԳԲ ինտերնետ', extraImg: 'https://www.ucom.am/storage/files/business-basic.svg' },
                { icon: 'https://www.ucom.am/storage/files/phone-reg.svg', text: '1000 րոպե', extraImg: 'https://www.ucom.am/storage/files/1.svg' },
                { icon: 'https://www.ucom.am/storage/files/message-square.svg', text: '1000 SMS' },
            ],
            color: "bg-[rgb(11,217,18)]"
        },
        {
            title: "BUSINESS Optimum",
            price: "5000 ֏",
            description: ["Ավելին"],
            details: [
                { icon: 'https://www.ucom.am/storage/files/internet.svg', text: 'Անսահմանափակ ինտերնետ' },
                { icon: 'https://www.ucom.am/storage/files/phone-reg.svg', text: '3000 րոպե', extraImg: 'https://www.ucom.am/storage/files/1.svg' },
                { icon: 'https://www.ucom.am/storage/files/message-square.svg', text: '3000 SMS' },
            ],
            color: "bg-[rgb(11,217,18)]"
        },
        {
            title: "uNet Corporate Basic",
            price: "18000 ֏",
            description: ["Ավելին"],
            details: [
                { icon: 'https://www.ucom.am/storage/files/website-icons-09.svg', text: '35Մբ/վ արագություն' },
                { icon: 'https://www.ucom.am/storage/files/wifi.svg', text: 'WiFi սարք' },
                { icon: 'https://www.ucom.am/storage/files/internet.svg', text: 'FTHH տեխնոլոգիա' },
            ],
            color: "bg-[rgb(11,217,18)]"
        },
        {
            title: "uNet Corporate Premium",
            price: "40000 ֏",
            description: ["Ավելին"],
            details: [
                { icon: 'https://www.ucom.am/storage/files/website-icons-09.svg', text: '75Մբ/վ արագություն' },
                { icon: 'https://www.ucom.am/storage/files/wifi.svg', text: 'WiFi սարք' },
                { icon: 'https://www.ucom.am/storage/files/internet.svg', text: 'FTHH տեխնոլոգիա' },
            ],
            color: "bg-[rgb(11,217,18)]"
        },
        {
            title: "Uplay Business Extra",
            price: "4900 ֏",
            description: ["Ավելին"],
            details: [
                { icon: 'https://www.ucom.am/storage/files/uplay-reg.svg', text: `165+ հեռուստաալիք՝Uplay հարթակում`, extraImg:"https://www.ucom.am/storage/files/icons-05-1-2.svg"},
                { icon: 'https://www.ucom.am/storage/files/hd.svg', text: '34 HD ալիք' },
                { icon: 'https://www.ucom.am/storage/files/tv-green010101-01.svg', text: '7 օր Catch-up'},
                { icon: 'https://www.ucom.am/storage/files/untitled-201-01.svg', text: 'Armflix և Megogo բաժանորդագրության հնարավորություն',extraImg:"https://www.svgrepo.com/show/356331/info-circle.svg" },
                { icon: 'https://www.ucom.am/storage/files/787-01-01-1.svg', text: 'Անվճար Smart TV Box' },
            ],
            color: "bg-[rgb(11,217,18)]"
        },
    ];

    return (
        <div className="mt-12 lg:mt-[60px] px-4 sm:px-6 md:px-10 lg:px-[50px]">
            <h1 className="text-white text-2xl sm:text-3xl lg:text-[40px] font-semibold text-center lg:text-left">
                Լավագույն առաջարկ
            </h1>

            <Swiper
                spaceBetween={20}
                slidesPerView={1}
                navigation
                modules={[Navigation, Autoplay]}
                autoplay={{ delay: 4000 }}
                breakpoints={{
                    640: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                    1280: { slidesPerView: 4 },
                }}
                className="mt-10"
            >
                {offers.map((offer, idx) => (
                    <SwiperSlide key={idx}>
                        <div className="w-full h-[550px] max-w-[350px] mx-auto flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300">
                            <div className={`h-[75px] sm:h-[85px] lg:h-[100px] ${offer.color} flex items-center text-white rounded-t-2xl px-4`}>
                                <h3 className="text-[23px] sm:text-lg lg:text-xl font-medium">{offer.title}</h3>
                            </div>
                            <div className="flex flex-col px-6 py-3 border-x border-gray-300 flex-1">
                                {offer.details.map((item, index) => (
                                    <div className="flex items-center mt-2" key={index}>
                                        <img src={item.icon} className="w-5 h-5 mr-2.5" />
                                        <p className='text-white'>{item.text}</p>
                                        {item.extraImg && <img src={item.extraImg} className="w-[60px] h-[25px] ml-auto" />}
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col justify-between border border-gray-300 rounded-b-xl p-4">
                                <div className="flex justify-between items-center">
                                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white">{offer.price}</h1>
                                    {offer.description.map((desc, i) => (
                                        <p key={i} className='text-gray-500 text-sm sm:text-base'>{desc}</p>
                                    ))}
                                </div>
                                <button className='mt-4 h-[50px] bg-[rgb(11,217,18)] text-white text-lg rounded-lg w-full'>
                                    Միանալ
                                </button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default Offers;
