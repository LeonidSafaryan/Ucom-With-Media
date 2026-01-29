function PayOnline() {
  return (
    <div className="w-full flex flex-col lg:flex-row justify-center items-start lg:items-center py-12 px-4 sm:px-6 lg:px-20 gap-10">
      <div className="relative w-full lg:w-[650px] h-[350px] bg-no-repeat bg-[url('https://www.ucom.am/images/pay_section_bg.png')] bg-right-bottom bg-[auto_116px] p-6 sm:p-10 rounded-xl shadow-lg flex flex-col justify-start">
        <h2 className="text-2xl sm:text-3xl lg:text-[40px] mb-4 sm:mb-5 font-semibold">Լիցքավորեք Ձեր հաշիվն առցանց</h2>
        <p className="text-sm sm:text-base mb-4">Մուտքագրեք Ձեր Ucom շարժական կամ ֆիքսված ծառայությունների համարը:</p>
        
        <div className="flex flex-row items-center gap-4 sm:gap-5 mt-2">
          <p className="inline-block border-b-2 border-b-[rgb(11,217,18)]">Հեռախոսահամար</p>
          <p className="inline-block border-b-2 border-b-gray-400 ml-5">ID</p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center mt-6 gap-4 sm:gap-5">
          <div className="relative w-[100px] sm:w-[50px] h-[50px] bg-gray-300 rounded-tl-[10px] rounded-bl-[10px] flex items-center justify-center">
            <p className="absolute top-3 right-2 text-sm">+374</p>
          </div>
          <input type="text" placeholder="xx xxx xxx" className="flex-1 h-[50px] border border-gray-300 rounded-tr-[10px] rounded-br-[10px] pl-3 text-base sm:text-lg" />
          <button className="w-full sm:w-[150px] h-[50px] sm:h-[75px] bg-[rgb(11,217,18)] text-lg sm:text-xl rounded-[10px] flex items-center justify-center gap-2">
            <i className="fa-solid fa-wallet"></i> Վճարել
          </button>
        </div>

        <img className="mt-6" src="https://www.ucom.am/images/payment_methods.svg" width="153" height="40" alt="Payment Methods"/>
      </div>
      <div className="w-full lg:w-[400px] flex flex-col gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] mb-2 sm:mb-5 font-semibold">Ucom հավելվածներ</h2>
          <p className="text-sm sm:text-base">Բացահայտեք հարմարավետության նոր ձևաչափ մեր<br />նորարարական բջջային հավելվածների միջոցով։</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col items-center gap-2">
            <img src="https://www.ucom.am/storage/files/rectangle-513-1-96x_-quality(75)-webp(80).png?token=710d0a011120397ac9e7aca2c33f7a4a" width="50" height="50" alt="Ucom App"/>
            <h3 className="text-base sm:text-lg">Ucom</h3>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img src="https://www.ucom.am/storage/files/285x285-96x_-quality(75)-webp(80).png?token=934e2bcc0b8db2e3de709370d6d9de0c" width="50" height="50" alt="Uplay App"/>
            <h3 className="text-base sm:text-lg">Uplay</h3>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img src="https://www.ucom.am/storage/files/new-upay.svg" width="50" height="50" alt="UPay App"/>
            <h3 className="text-base sm:text-lg">UPay</h3>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img src="https://www.ucom.am/storage/files/ukid_1.svg" width="50" height="50" alt="UKid App"/>
            <h3 className="text-base sm:text-lg">UKid</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayOnline;
