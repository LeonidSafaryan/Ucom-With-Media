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
                        <p className="gray">Բացահայտեք հարմարավետության նոր ձևաչափ մեր<br/> նորարարական բջջային հավելվածների միջոցով։</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PayOnline
