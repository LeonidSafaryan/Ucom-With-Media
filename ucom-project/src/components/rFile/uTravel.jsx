function Utravel() {
    return (
        <div className="w-full flex flex-col overflow-x-hidden my-[50px] px-4">
            <div className="flex flex-col lg:flex-row justify-center gap-10">
                <div className="flex flex-col lg:flex-row items-center gap-6">
                    <div className="text-center lg:text-left">
                        <h1 className="text-[30px] lg:ml-[150px]">
                            uTravel ինտերնետ <br /> փաթեթ
                        </h1>
                        <p className="text-gray mt-5 mb-5 lg:ml-[145px]">
                            Ճանապարհն ուր էլ որ տանի, Ucom-ի հետ միշտ <br />
                            կապի մեջ եք։ Վրաստան, ԱՄԷ, Եգիպտոս, <br />
                            Իտալիա, Իսպանիա, Ավստրիա և մի շարք <br />
                            հայտնի ուղղություններ մեկնելիս ակտիվացրեք <br />
                            uTravel մատչելի ռոումինգ ինտերնետ <br />
                            փաթեթներից մեկը։
                        </p>
                        <button className="lg:ml-[145px] w-[125px] h-[60px] rounded-lg border border-green-400">
                            Մանրամասն
                        </button>
                    </div>
                    <img
                        src="https://www.ucom.am/storage/files/banner-5-2-1-580x_-quality(75)-webp(80).png?token=27376e09d2706bb00a6d00997ae8047b"
                        className="w-[250px] h-[250px] lg:mt-[130px]"
                    />
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-6">
                    <div className="text-center lg:text-left">
                        <h1 className="text-[30px] lg:ml-[150px]">
                            Ինտերնետ <br /> ռոումինգում <br /> փաթեթներ
                        </h1>
                        <p className="text-gray mt-5 mb-5 lg:ml-[145px]">
                            Եթե ցանկանում եք անընդմեջ կիսվել Ձեր <br />
                            հանգստի գեղեցիկ դրվագներով, <br />
                            ակտիվացրե՛ք Ինտերնետ ռոումինգում <br />
                            փաթեթներից որևէ մեկը։
                        </p>
                        <button className="lg:ml-[145px] w-[125px] h-[60px] rounded-lg border border-green-400">
                            Մանրամասն
                        </button>
                    </div>
                    <img
                        src="https://www.ucom.am/storage/files/banner-3-2-2-580x_-quality(75)-webp(80).png?token=31bbab9a07159152e599a281440c2fec"
                        className="w-[250px] h-[250px] lg:mt-[130px]"
                    />
                </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-6 mt-10">
                <div className="text-center lg:text-left">
                    <h1 className="text-[30px] lg:ml-[150px]">
                        Չաթ ռոումինգում
                    </h1>
                    <p className="text-gray mt-5 mb-5 lg:ml-[145px]">
                        Եգիպտոս, Վրաստան, Հունաստան, ԱՄԷ, <br />
                        Կիպրոս, Իտալիա, Իսպանիա կամ նշված այլ <br />
                        ծովափնյա երկիր մեկնելիս մնացե՛ք կապի մեջ։
                    </p>
                    <button className="lg:ml-[145px] w-[125px] h-[60px] rounded-lg border border-green-400">
                        Մանրամասն
                    </button>
                </div>
                <img
                    src="https://www.ucom.am/storage/files/banner-4-1-1-580x_-quality(75)-webp(80).png?token=c1510d4273fea2433a3b229bb5acc5ba"
                    className="w-[250px] h-[250px] lg:mt-[70px]"
                />
            </div>
        </div>
    );
}

export default Utravel;
