function Footer() {
  return (
    <>
      <div className="flex justify-around items-start bg-[#c6c9cf] h-[550px]">
        <div className="mt-[40px] w-[400px bg-white rounded-[10px] p-[20px] text-[16px] leading-[30px]">
          <p>Զանգերի սպասարկում 24/7</p>
          <p><i className="fa-solid fa-phone"></i>  011 444 444, 444</p>
          <p>Ucom ծառայությունների պայմանների և<br />
            սպասարկման վերաբերյալ կարող եք դիմել<br />
            հետևյալ էլ․ հասցեով՝</p>
          <p><i className="fa-solid fa-envelope"></i> 444@ucom.am</p>
          <p>Գլխամասային գրասենյակ ներկայացման<br />
            ենթակա բոլոր հարցերով կարող եք դիմել<br />
            հետևյալ էլ․ հասցեով՝</p>
          <p><i className="fa-solid fa-envelope"></i> info@ucom.am</p>
          <p>Մենք այստեղ ենք</p>
          <p><i className="fa-solid fa-location-dot"></i>  Սպասարկման կենտրոններ</p>
        </div>
        <div className="mt-[40px]">
          <p className="gap-5">
            Ucom ընկերություն <br />
            Ucom-ի մասին <br />
            Ucom-ի ղեկավարները <br />
            Կորպորատիվ կառավարում <br />
            Նորությունների արխիվ <br />
            Գնումներ <br />
            Աշխատանք <br />
            Հաշվետվություններ <br />
            <span>Գործարար էթիկա և<br />
              համապատասխանություն</span> <br />
          </p>
        </div>
        <div className="mt-[40px]">
          <p className="gap-5">
            Օգնություն <br />
            Հետադարձ կապ <br />
            <span>Ucom սպասարկման<br />
              կենտրոններ
            </span><br />
            <span>Օգտակար<br />
              հեռախոսահամարներ</span>
          </p>
        </div>
        <div className="mt-[40px]">
          <p className="gap-5">
            Տեղեկատվություն <br />
            Հայտարարություններ <br />
            Անհրաժեշտ փաստաթղթեր <br />
            <span>Ընդհանուր դրույթներ և <br />
              պայմաններ
            </span><br />
            <span>Անձնական տվյալների <br />
              մշակման քաղաքականություն</span> <br />
            Ծածկույթ <br />
            ISO 9001 Սերտիֆիկատ <br />
            ISO 27001 Սերտիֆիկատ <br />
            ISO 37001 Սերտիֆիկատ <br />
            ISO 37301 Սերտիֆիկատ <br />
            <span>Պրոֆիլակտիկ (պահպանման) <br />
              աշխատանքներ,<br />
              խափանումներ</span> <br />
            <span>Պաշտպանություն <br />
              խարդախություններից
            </span> <br />
            Արխիվ
          </p>
        </div>
        <div className="mt-[40px]">
          <div className="flex gap-4">
            <img src="https://www.ucom.am/images/app_logo@2x.png" className="w-[45px] h-[45px] rounded-17px" />
            <p><b>Ucom հավելված</b><br />Android-ի և iOS-ի <br /> համար</p>
            <img src="https://www.ucom.am/storage/settings/qr.jpg" className="w-[55px] h-[55px]" />
          </div>
          <div className="mt-[10px]">
            <button>
              <img src="https://www.ucom.am/images/google_play.svg" />
            </button>
            <button>
              <img src="https://www.ucom.am/images/apple_store.svg" />
            </button>
          </div>
          <div className="text-[gray] flex justify-end text-[25px] gap-4 mt-[20px]">
            <i className="fa-brands fa-square-facebook"></i>
            <i className="fa-brands fa-linkedin-in"></i>
            <i className="fa-brands fa-x-twitter"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-youtube"></i>
          </div>
        </div>
      </div>
      <div className="bg-[#c6c9cf] h-[90px] flex justify-between items-center border-t-[gray] border-t border-solid;">
        <div>
          <div className="flex flex-row ml-[50px] gap-2">
            <img src="https://www.ucom.am/images/short_logo.svg" className="flex" />
            <p className="text-[gray] text-[10px]"> © Հեղինակային իրավունք Ucom ՓԲԸ 2026. Բոլոր իրավունքները պաշտպանված են</p>
          </div>
          <p className="ml-[50px] mt-[10px] text-[10px] flex flex-col">Հայերեն, ռուսերեն և անգլերեն լեզուներով ներկայացված կամ հրապարակված տեղեկատվության<br />
            միջև որևէ անհամապատասխանության դեպքում խնդրում ենք առաջնորդվել հայերեն տարբերակով։</p>
        </div>
        <div className="flex gap-2 mr-[50px] items-center flex-cols">
          <p>Developed by</p>
          <img src="https://www.ucom.am/images/s1_logo.svg" className="w-[99px] h-[12px] mt-[10px]" />
        </div>
      </div>
    </>
  )
}

export default Footer
