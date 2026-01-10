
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
                <div className="partII"></div>
            </header>
        </div>
    )
}

export default Header
