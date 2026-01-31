function Cards() {
    return (
        <div className="w-full overflow-x-hidden mt-[70px] px-4 lg:px-[275px]">

            {/* ROW 1 */}
            <div className="flex flex-col lg:flex-row gap-5">
                <div className="w-full lg:w-[400px] h-[200px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/shutterstock-12042404351-converted2.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        Ներբեռնելով <span className="text-green-400">Ucom հավելվածը</span>
                    </div>
                </div>

                <div className="w-full lg:w-[400px] h-[200px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/message_1.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        Օգտվելով կայքի առցանց օգնության ծառայությունից
                    </div>
                </div>

                <div className="w-full lg:w-[400px] h-[200px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/message_1.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        Գրելով մեր <span className="text-green-300">Facebook</span> կամ{" "}
                        <span className="text-green-300">Instagram</span> էջերին
                    </div>
                </div>
            </div>

            {/* ROW 2 */}
            <div className="flex flex-col lg:flex-row gap-5 mt-[50px]">
                <div className="w-full lg:w-[400px] h-[300px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/message_1.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        Ուղարկելով էլեկտրոնային նամակ{" "}
                        <span className="text-green-300">444@ucom.am</span> հասցեին կամ{" "}
                        <span className="text-green-300">info@ucom.am</span>
                    </div>
                </div>

                <div className="w-full lg:w-[400px] h-[300px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/support-copy.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        Զանգահարելով <span className="text-green-300">444</span> կամ{" "}
                        <span className="text-green-300">011 444 444</span>
                    </div>
                </div>

                <div className="w-full lg:w-[400px] h-[300px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/location.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        Այցելելով Ucom-ի սպասարկման և վաճառքի կենտրոն
                    </div>
                </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-5 mt-[50px]">
                <div className="w-full lg:w-[400px] h-[300px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/home-1.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        <span className="text-green-300">Գլխամասային գրասենյակ</span><br />
                        "Յուքոմ" ՓԲԸ <br />
                        ՀՀ, Երևան 0069,<br />
                        Դավիթ Անհաղթի 8/4 <br />
                        Հեռ.`    +374 11 400 400 <br />
                        Ֆաքս` +374 11 400 401 <br />
                        էլ. փոստ` info@ucom.am <br />
                    </div>
                </div>
                <div className="w-full lg:w-[400px] h-[300px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/contract.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        <span className="text-green-300">Անհրաժեշտ փաստաթղթեր</span>
                    </div>
                </div>

                <div className="w-full lg:w-[400px] h-[300px] border rounded-lg p-5">
                    <div className="w-[70px] h-[70px] bg-green-200 rounded-full flex justify-center items-center">
                        <img
                            src="https://www.ucom.am/storage/files/minutes.svg"
                            className="w-[40px] h-[40px]"
                        />
                    </div>
                    <div className="text-[18px] mt-4">
                        <span className="text-green-300">Օգտակար համարներ</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cards;
