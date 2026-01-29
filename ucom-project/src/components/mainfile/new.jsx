function New() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">Նորություններ Ucom-ից</h1>
        <p className="text-green-600 mt-2 sm:mt-0 cursor-pointer">
          Տեսնել բոլորը <i className="fa-solid fa-chevron-right"></i>
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden">
          <img
            src="https://www.ucom.am/storage/files/zovuni-unity-900x600.jpg-880x_-quality(75)-webp(80)-o(jpg).webp?token=22dabbb8a9282dc4f0c2cd0b2576c640"
            alt="Zovuni News"
            className="w-full h-auto object-cover"
          />
          <div className="p-4">
            <p className="text-gray-500 text-sm mb-2">Հունվար 19,2026</p>
            <h5 className="text-lg font-medium">
              Ucom-ի ֆիքսված կապի ցանցի ծառայությունները հասանելի են Զովունիում
            </h5>
          </div>
        </div>
        <div className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden">
          <img
            src="https://www.ucom.am/storage/files/hecttor-01.jpg-880x_-quality(75)-webp(80)-o(jpg).webp?token=18f9396558588cc7963ef516e89770b7"
            alt="Hecttor AI"
            className="w-full h-auto object-cover"
          />
          <div className="p-4">
            <p className="text-gray-500 text-sm mb-2">Հունվար 13,2026</p>
            <h5 className="text-lg font-medium">
              Ucom-ը ներդնում է Hecttor AI-ը՝ բարձրացնելու զանգերի կենտրոնի հաղորդակցության որակը
            </h5>
          </div>
        </div>
        <div className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden">
          <img
            src="https://www.ucom.am/storage/files/tigran-mets-900x600.jpg-880x_-quality(75)-webp(80)-o(jpg).webp?token=ecf173a1d002a0b4118d575d6ad4011c"
            alt="Tigran Mets"
            className="w-full h-auto object-cover"
          />
          <div className="p-4">
            <p className="text-gray-500 text-sm mb-2">Դեկտեմբեր 26,2025</p>
            <h5 className="text-lg font-medium">
              Վերաբացվեց Ucom-ի վաճառքի և սպասարկման կենտրոնը Տիգրան Մեծի պողոտայում
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default New;
