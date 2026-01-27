
function Header() {
    return (
        <div>
            <header>
                <div className="flex justify-between items-center flex-row h-[75px] border-b-[grey] border-b border-solid">
                    <div className="flex items-center gap-5 flex-row ml-[50px]">
                        <p className="border-b-2 border-b-[rgb(21,193,21)] border-solid">Անհատներ</p>
                        <p className="bzn">Բիզնես</p>
                    </div>
                    <div className="flex gap-5 p-[30px]">
                        <div className="flex gap-2.5 mt-[30px]">
                            <i className="fa-solid fa-phone"></i>
                            <p>444 |
                                011 444 444
                            </p>
                        </div>
                        <div className="flex gap-5 p-[30px]">
                            <i className="fa-solid fa-question text-[gray] p-0.5 rounded-[20px] border-2 border-solid border-[gray]"></i>
                            <p>Օգնություն
                            </p>
                        </div>
                        <div className="flex gap-5 p-[30px]">
                            <p>Մուտք
                                <i className="fa-solid fa-chevron-down text-[gray]"></i>
                            </p>
                        </div>
                        <div className="flex gap-5 p-[30px]">
                            <i className="fa-solid fa-globe text-[gray]"></i>
                            <p>Հայ
                            </p>
                            <i className="fa-solid fa-chevron-down text-[gray]"></i>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between items-center flex-row h-[75px]">
                    <div className="flex items-center justify-center gap-5 ml-[50px]">
                        <img src="https://www.ucom.am/images/main_logo.svg" alt="ucom logo" className=" h-[47px] w-24" />
                        <p className="text-[gray]">Տան համար
                            <i className="fa-solid fa-chevron-down text-[gray]"></i>
                        </p>
                        <p className="text-[gray]">Շարժական կապ
                            <i className="fa-solid fa-chevron-down text-[gray]"></i>
                        </p>
                        <p className="text-[gray]">Ռոումինգ</p>
                        <p className="text-[gray]">5G ցանց
                            <span className="text-[black] text-base leading-[1em] rounded font-semibold h-4 ml-0.5 px-1 py-0.5 bg-[#7ce00b]">Նոր</span>
                        </p>
                        <p className="text-[gray]">Uplay
                            <span className="text-[black] text-base leading-[1em] rounded font-semibold h-4 ml-0.5 px-1 py-0.5 bg-[#7ce00b]">Նոր</span>
                        </p>
                    </div>
                    <div className="flex items-center justify-center flex-row gap-5 mr-[50px]">
                        <i className="fa-solid fa-magnifying-glass text-[gray] text-[40px] border-r-[gray] border-r border-solid"></i>
                        <p><i className="fa-solid fa-cart-shopping"></i>
                            Առցանց խանութ
                        </p>
                        <button className="bg-[rgba(21,193,2,0.4)] text-base cursor-pointer px-5 py-2.5 rounded-[20px] border-[none]"><i class="fa-solid fa-wallet"></i>
                            Վճարել
                        </button>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header
