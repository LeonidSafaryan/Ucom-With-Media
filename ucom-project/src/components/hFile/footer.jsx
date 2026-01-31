import React from "react";

function Footer() {
  return (
    <footer className="bg-[#c6c9cf] text-gray-800 mt-[50px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="space-y-3 bg-white p-4 rounded-lg shadow-md">
          <p>Զանգերի սպասարկում 24/7</p>
          <p><i className="fa-solid fa-phone"></i> 011 444 444, 444</p>
          <p>
            Ucom ծառայությունների պայմանների և սպասարկման վերաբերյալ կարող եք դիմել
            հետևյալ էլ․ հասցեով՝
          </p>
          <p><i className="fa-solid fa-envelope"></i> 444@ucom.am</p>
          <p>
            Գլխամասային գրասենյակ ներկայացման ենթակա բոլոր հարցերով կարող եք դիմել
            հետևյալ էլ․ հասցեով՝
          </p>
          <p><i className="fa-solid fa-envelope"></i> info@ucom.am</p>
          <p>Մենք այստեղ ենք</p>
          <p><i className="fa-solid fa-location-dot"></i> Սպասարկման կենտրոններ</p>
        </div>
        <div className="space-y-2 text-sm">
          <p>Ucom ընկերություն</p>
          <p>Ucom-ի մասին</p>
          <p>Ucom-ի ղեկավարները</p>
          <p>Կորպորատիվ կառավարում</p>
          <p>Նորությունների արխիվ</p>
          <p>Գնումներ</p>
          <p>Աշխատանք</p>
          <p>Հաշվետվություններ</p>
          <p>Գործարար էթիկա և համապատասխանություն</p>
        </div>
        <div className="space-y-2 text-sm">
          <p>Օգնություն</p>
          <p>Հետադարձ կապ</p>
          <p>Ucom սպասարկման կենտրոններ</p>
          <p>Օգտակար հեռախոսահամարներ</p>
        </div>
        <div className="space-y-2 text-sm">
          <p>Տեղեկատվություն</p>
          <p>Հայտարարություններ</p>
          <p>Անհրաժեշտ փաստաթղթեր</p>
          <p>Ընդհանուր դրույթներ և պայմաններ</p>
          <p>Անձնական տվյալների մշակման քաղաքականություն</p>
          <p>Ծածկույթ</p>
          <p>ISO 9001, ISO 27001, ISO 37001, ISO 37301 Սերտիֆիկատներ</p>
          <p>Պրոֆիլակտիկ աշխատանքներ, խափանումներ</p>
          <p>Պաշտպանություն խարդախություններից</p>
          <p>Արխիվ</p>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <img src="https://www.ucom.am/images/app_logo@2x.png" className="w-10 h-10 rounded-lg" alt="Ucom App"/>
            <p>
              <b>Ucom հավելված</b><br />Android և iOS համար
            </p>
            <img src="https://www.ucom.am/storage/settings/qr.jpg" className="w-14 h-14" alt="QR"/>
          </div>

          <div className="flex gap-2">
            <button>
              <img src="https://www.ucom.am/images/google_play.svg" alt="Google Play"/>
            </button>
            <button>
              <img src="https://www.ucom.am/images/apple_store.svg" alt="App Store"/>
            </button>
          </div>

          <div className="flex gap-4 text-gray-600 text-xl">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-linkedin-in"></i>
            <i className="fa-brands fa-x-twitter"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-youtube"></i>
          </div>
        </div>
      </div>
      <div className="bg-[#c6c9cf] border-t border-gray-400 py-4 flex flex-col lg:flex-row justify-between items-center px-4 sm:px-6 lg:px-20 text-gray-500 text-xs gap-4">
        <div className="flex flex-col lg:flex-row gap-2 items-center lg:items-start">
          <img src="https://www.ucom.am/images/short_logo.svg" className="h-5" alt="Ucom Logo"/>
          <p>© Հեղինակային իրավունք Ucom ՓԲԸ 2026. Բոլոր իրավունքները պաշտպանված են</p>
        </div>
        <p className="text-center lg:text-left">
          Հայերեն, ռուսերեն և անգլերեն լեզուներով ներկայացված կամ հրապարակված տեղեկատվության միջև որևէ անհամապատասխանության դեպքում խնդրում ենք առաջնորդվել հայերեն տարբերակով։
        </p>
        <div className="flex gap-2 items-center">
          <p>Developed by</p>
          <img src="https://www.ucom.am/images/s1_logo.svg" className="h-3" alt="Developer Logo"/>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
