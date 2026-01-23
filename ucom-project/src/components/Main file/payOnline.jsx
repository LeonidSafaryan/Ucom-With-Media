import "./payOnline.css"
function PayOnline() {
    return (
        <>
            <div className="main">
                <div className="dI">
                    <div className="anun">
                        <h2 className="hash">Լիցքավորեք Ձեր հաշիվն առցանց</h2>
                        <p>Մուտքագրեք Ձեր Ucom շարժական կամ ֆիքսված ծառայությունների համարը:</p>
                    </div>
                    <p className="her">Հեռախոսահամար</p>
                    <p className="id">ID</p>
                    <div className="inputBox">
                        <div className="defaultPh">
                            +374
                        </div>
                        <input type="text" placeholder="xx xxx xxx" className="input" />
                        <button className="btnPay"><i class="fa-solid fa-wallet"></i>
                            Վճարել</button>
                    </div>
                    <img class="payment_methods" src="https://www.ucom.am/images/payment_methods.svg" width="253" height="40"></img>
                </div>
                <div className="dII">
                    <div className="anun">
                        <h2 className="hash">Ucom հավելվածներ</h2>
                        <p className="gray">Բացահայտեք հարմարավետության նոր ձևաչափ մեր<br /> նորարարական բջջային հավելվածների միջոցով։</p>
                    </div>
                    <div className="apps">
                        <div className="r">
                            <div className="app1">
                                <img src="https://www.ucom.am/storage/files/rectangle-513-1-96x_-quality(75)-webp(80).png?token=710d0a011120397ac9e7aca2c33f7a4a" width="50" height="50" />
                                <h2>Ucom</h2>
                            </div>
                            <div className="app2">
                                <img src="https://www.ucom.am/storage/files/285x285-96x_-quality(75)-webp(80).png?token=934e2bcc0b8db2e3de709370d6d9de0c" width="50" height="50"></img>
                                <h2>Uplay</h2>
                            </div>
                        </div>
                        <div className="r">
                            <div className="app1">
                                <img src="https://www.ucom.am/storage/files/new-upay.svg" width="50" height="50" />
                                <h2>UPay</h2>
                            </div>
                            <div className="app2">
                                <img src="https://www.ucom.am/storage/files/ukid_1.svg" width="50" height="50"></img>
                                <h2>UKid</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PayOnline
