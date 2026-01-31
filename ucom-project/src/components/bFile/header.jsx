import React from "react";
import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="w-full border-b border-gray-300">
            <div className="flex justify-between items-center h-[75px] px-4 lg:px-[50px]">
                <Link to="/buisness" className="flex items-center gap-5">
                    <p className="border-b-2 text-white border-b-[rgb(21,193,21)]">Անհատներ</p>
                    <p className="hidden sm:block text-white">Բիզնես</p>
                </Link>
                <div className="hidden lg:flex gap-6 items-center">
                    <div className="flex gap-2 items-center">
                        <i className="fa-solid fa-phone text-white"></i>
                        <p className="text-white">444 | 011 444 444</p>
                    </div>

                    <Link to="/Help" className="flex gap-2 items-center">
                        <i className="fa-solid fa-question text-gray-500 border-2 border-gray-400 rounded-full p-1"></i>
                        <p className="text-white">Օգնություն</p>
                    </Link>

                    <p className="text-white">
                        Մուտք <i className="fa-solid fa-chevron-down text-gray-500"></i>
                    </p>

                    <div className="flex items-center gap-1">
                        <i className="fa-solid fa-globe text-gray-500"></i>
                        <p className="text-white">Հայ</p>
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
                        <p className="text-white">
                            Տան համար <i className="fa-solid fa-chevron-down"></i>
                        </p>
                        <p className="text-white">
                            Ֆիքսված ծառայություններ<i className="fa-solid fa-chevron-down"></i>
                        </p>
                        <p className="text-white">Բիզնես լուծումներ<i className="fa-solid fa-chevron-down"></i></p>
                        <p className="text-white">
                            Ամպային  լուծումներ<i className="fa-solid fa-chevron-down"></i>
                        </p>
                        <p className="text-white">
                            Uplay   
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <i className="fa-solid fa-magnifying-glass text-gray-500 text-2xl"></i>

                    <p className="hidden sm:flex items-center gap-2 text-white">
                        <i className="fa-solid fa-cart-shopping text-white"></i>
                        Առցանց խանութ
                    </p>
                    <button className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full">
                        <i className="fa-solid fa-wallet"></i>
                        Վճարել
                    </button>
                    <i className="text-white fa-solid fa-bars text-2xl lg:hidden"></i>
                </div>
            </div>
        </header>
    );
}

export default Header;
