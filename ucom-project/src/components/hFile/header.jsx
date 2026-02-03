import React from "react";
import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="w-full border-b border-gray-300">
            <div className="flex justify-between items-center h-[75px] px-4 lg:px-[50px]">
<<<<<<< HEAD
                <Link className="flex items-center gap-5">
=======
                <Link to="/buisness" className="flex items-center gap-5">
>>>>>>> biznes
                    <p className="border-b-2 border-b-[rgb(21,193,21)]">Անհատներ</p>
                    <p className="hidden sm:block">Բիզնես</p>
                </Link>
                <div className="hidden lg:flex gap-6 items-center">
                    <div className="flex gap-2 items-center">
                        <i className="fa-solid fa-phone"></i>
                        <p>444 | 011 444 444</p>
                    </div>

                    <Link to="/Help" className="flex gap-2 items-center">
                        <i className="fa-solid fa-question text-gray-500 border-2 border-gray-400 rounded-full p-1"></i>
                        <p>Օգնություն</p>
                    </Link>

                    <p>
                        Մուտք <i className="fa-solid fa-chevron-down text-gray-500"></i>
                    </p>

                    <div className="flex items-center gap-1">
                        <i className="fa-solid fa-globe text-gray-500"></i>
                        <p>Հայ</p>
                        <i className="fa-solid fa-chevron-down text-gray-500"></i>
                    </div>
                </div>
            </div>
            <div className="flex justify-between items-center h-[75px] px-4 lg:px-[50px]">
                <div className="flex items-center gap-4 lg:gap-6">
                    <Link to="/"><img
                        src="https://www.ucom.am/images/main_logo.svg"
                        alt="ucom logo"
                        className="h-[40px] lg:h-[47px]"
                    /></Link>
                    <div className="hidden lg:flex gap-5 text-gray-500">
                        <p>
                            Տան համար <i className="fa-solid fa-chevron-down"></i>
                        </p>
                        <p>
                            Շարժական կապ <i className="fa-solid fa-chevron-down"></i>
                        </p>
                        <Link to="/rouming">Ռոումինգ</Link>
                        <p>
                            5G ցանց
                            <span className="ml-1 px-1 py-0.5 bg-[#7ce00b] text-black text-sm rounded font-semibold">
                                Նոր
                            </span>
                        </p>
                        <p>
                            Uplay
                            <span className="ml-1 px-1 py-0.5 bg-[#7ce00b] text-black text-sm rounded font-semibold">
                                Նոր
                            </span>
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <i className="fa-solid fa-magnifying-glass text-gray-500 text-2xl"></i>

                    <p className="hidden sm:flex items-center gap-2">
                        <i className="fa-solid fa-cart-shopping"></i>
                        Առցանց խանութ
                    </p>
                    <button className="hidden md:flex items-center gap-2 bg-[rgba(21,193,2,0.4)] px-4 py-2 rounded-full">
                        <i className="fa-solid fa-wallet"></i>
                        Վճարել
                    </button>
                    <i className="fa-solid fa-bars text-2xl lg:hidden"></i>
                </div>
            </div>
        </header>
    );
}

export default Header;
