function BaniHamar() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-center items-center">
        <div className="flex flex-col lg:flex-row items-center border border-gray-300 rounded-xl p-4 shadow-md">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-[30px] font-semibold mb-2">
              Ընտանիքի <i className="fa-solid fa-chevron-right"></i><br />
              համար
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Տան ինտերնետ, բջջային <br /> ծառայություններ և TV
            </p>
          </div>
          <div className="flex-1 mt-4 lg:mt-0 flex justify-center">
            <img 
              src="https://www.ucom.am/storage/files/unity5000-uplay-670x_-quality(75)-webp(80).png?token=958ca1942a69023af9eeec62c6a35019" 
              className="max-w-full h-auto rounded-lg"
              alt="Ընտանիքի համար" 
            />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-center border border-gray-300 rounded-xl p-4 shadow-md">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-[30px] font-semibold mb-2">
              Անհատների <i className="fa-solid fa-chevron-right"></i><br />
              համար
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Փաթեթներ (ինտերնետ, զանգեր և SMS)
            </p>
          </div>
          <div className="flex-1 mt-4 lg:mt-0 flex justify-center">
            <img 
              src="https://www.ucom.am/storage/files/anhatneri-hamar-670x_-quality(75)-webp(80).png?token=329abdeac578e0dfebd2ea5b45bce122" 
              className="max-w-full h-auto rounded-lg"
              alt="Անհատների համար" 
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default BaniHamar;
