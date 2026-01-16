
function Header() {
    return (
        <div>
            <header>
                <div className="partI">
                    <div className="firstPart">
                        <p className="anh">Անհատներ</p>
                        <p className="bzn">Բիզնես</p>
                    </div>
                    <div className="secondPart">
                        <div className="phoneCall">
                            <i class="fa-solid fa-phone"></i>
                            <p className="phoneNumber">444 |
                                011 444 444
                            </p>
                        </div>
                        <div className="phoneCall">
                            <i class="fa-solid fa-question"></i>
                            <p className="phoneNumber">Օգնություն
                            </p>
                        </div>
                        <div className="phoneCall">
                            <p className="phoneNumber">Մուտք
                                <i class="fa-solid fa-chevron-down"></i>
                            </p>
                        </div>
                        <div className="phoneCall">
                            <i class="fa-solid fa-globe"></i>
                            <p className="phoneNumber">Հայ
                            </p>
                            <i class="fa-solid fa-chevron-down"></i>
                        </div>
                    </div>
                </div>
                <div className="partII">
                    <div className="part1">
                        <img src="https://www.ucom.am/images/main_logo.svg" alt="ucom logo" className="uLogo"/>
                        <p className="p1">Տան համար
                            <i class="fa-solid fa-chevron-down"></i>                            
                        </p>
                        <p className="p1">Շարժական կապ
                            <i class="fa-solid fa-chevron-down"></i>                            
                        </p>
                        <p className="p1">Ռոումինգ</p>
                        <p className="p1">5G ցանց
                            <span class="sticker">Նոր</span>
                        </p>
                        <p className="p1">Uplay
                            <span class="sticker">Նոր</span>
                        </p>
                    </div>
                    <div className="part2">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <p><i class="fa-solid fa-cart-shopping"></i>
                        Առցանց խանութ
                        </p>
                        <button className="btn1"><i class="fa-solid fa-wallet"></i>
                            Վճարել
                        </button>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header
