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
                </div>
            </div>
        </>
    )
}

export default PayOnline
