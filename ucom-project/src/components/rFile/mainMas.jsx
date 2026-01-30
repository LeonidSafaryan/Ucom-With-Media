function MainMas() {
  return (
    <>
      <div className="min-h-[700px] flex justify-center items-center px-4">
        <div className="flex flex-col justify-center items-center w-full lg:w-[80%] bg-gray-200 rounded-lg relative p-6">
          <img
            src="https://www.ucom.am/storage/files/image-5-998x_-quality(75)-webp(80).png?token=fe3c068df5c03d8443f50bb76d37aa7d"
            className="
              w-[200px] h-[200px]
              sm:w-[250px] sm:h-[250px]
              lg:w-[400px] lg:h-[400px]
              static
              lg:absolute
              lg:top-0 lg:right-0
              mt-6 lg:mt-0
            "
          />
          <div className="flex flex-col items-center lg:items-start w-full">
            <h1 className="text-3xl lg:text-4xl font-bold mb-6">
              Ռոումինգ
            </h1>
            <div className="w-full lg:w-[600px] bg-white rounded-lg p-6 flex flex-col gap-6">

              <div className="flex gap-6">
                <p className="border-b-2 border-green-500">
                  Ռոումինգ
                </p>
                <p className="text-gray-400 border-b-2 border-transparent">
                  Միջազգային զանգեր
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p>Երկիր</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Գրեք երկիրը"
                    className="w-full sm:w-[350px] border border-gray-300 rounded px-3 py-2"
                  />
                  <button className="bg-green-500 text-white px-4 py-2 rounded">
                    <i className="fa-solid fa-magnifying-glass mr-2"></i>
                    Որոնել
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col mt-10 gap-5 w-full">
              <p className="text-center lg:text-left">
                Հիմնական ուղղություններ
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <div className="w-[120px] h-[50px] bg-white flex items-center justify-center gap-2 rounded-full">
                  <img src="https://www.ucom.am/images/flags/CY.svg" className="w-5 h-5" />
                  Կիպրոս
                </div>
                <div className="w-[120px] h-[50px] bg-white flex items-center justify-center gap-2 rounded-full">
                  <img src="https://www.ucom.am/images/flags/EG.svg" className="w-5 h-5" />
                  Եգիպտոս
                </div>
                <div className="w-[120px] h-[50px] bg-white flex items-center justify-center gap-2 rounded-full">
                  <img src="https://www.ucom.am/images/flags/GE.svg" className="w-5 h-5" />
                  Վրաստան
                </div>
                <div className="w-[120px] h-[50px] bg-white flex items-center justify-center gap-2 rounded-full">
                  <img src="https://www.ucom.am/images/flags/IT.svg" className="w-5 h-5" />
                  Իտալիա
                </div>
                <div className="w-[120px] h-[50px] bg-white flex items-center justify-center gap-2 rounded-full">
                  <img src="https://www.ucom.am/images/flags/AE.svg" className="w-5 h-5" />
                  ԱՄԷ
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MainMas;
