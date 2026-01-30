function MainMas() {
    return (
        <>
            <div className="h-[700px] flex justify-center items-center">
                <div className="flex flex-col justify-center items-center w-[80%] h-[90%] bg-gray-200 rounded-lg relative" >
                    <img src="https://www.ucom.am/storage/files/image-5-998x_-quality(75)-webp(80).png?token=fe3c068df5c03d8443f50bb76d37aa7d" className="w-[400px] h-[400px] ml-[800px] mt-[2  00px] absolute top-0 right-0  " />
                    <div className="flex flex-col mb-200px">
                        <h1 className="text-4xl font-bold">Ռոումինգ</h1>
                        <div className="relative w-[600px] h-[200px] bg-white rounded-lg mt-5 flex justify-center items-center gap-20">
                            <div className="flex justify-start items-start gap-5 mr-[300px] mb-[150px]">
                                <p className="border-b-2 border-green-500">Ռոումինգ</p>
                                <p className="text-gray border-b-2 border-solid">Միջազգային զանգեր</p>
                            </div>
                            <div className="mr-[400px] absolute top-[100px] left--40px flex flex-col justify-center items-center gap-3">
                                <p>Երկիր</p>
                                <div className="flex ml-[150px] mb-[50px] gap-3">
                                    <input type="text" placeholder="Գրեք երկիրը" className="w-[400px] ml-[200px] border border-gray-300 rounded px-3 py-2" />
                                    <button className="bg-green-500 px-4 py-2 rounded">
                                        <i className="fa-solid fa-magnifying-glass"></i>
                                        Որոնել
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col mt-10 gap-5">
                            <p className="text-center">Հիմնական ուղղություններ</p>
                            <div className="flex gap-3">
                                <p className="w-[110px] h-[50px] bg-white flex items-center justify-center rounded-[50px]"><img src="https://www.ucom.am/images/flags/CY.svg" alt="" /> Կիպրոս</p>
                                <p className="w-[110px] h-[50px] bg-white flex items-center justify-center rounded-[50px]"><img src="https://www.ucom.am/images/flags/EG.svg" alt="" /> Եգիպտոս</p>                                <p></p>
                                <p className="w-[110px] h-[50px] bg-white flex items-center justify-center rounded-[50px]"><img src="https://www.ucom.am/images/flags/GE.svg" alt="" /> Վրաստան</p>  
                                <p className="w-[110px] h-[50px] bg-white flex items-center justify-center rounded-[50px]"><img src="https://www.ucom.am/images/flags/IT.svg" alt="" /> Իտալիա</p>
                                <p className="w-[110px] h-[50px] bg-white flex items-center justify-center rounded-[50px]"><img src="https://www.ucom.am/images/flags/AE.svg" alt="" /> ԱՄԷ</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default MainMas;
