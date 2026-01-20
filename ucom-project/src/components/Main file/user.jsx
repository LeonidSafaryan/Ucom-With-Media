import "./user.css"
function User() {
    return (
        <>
            <div className="div">
                <h1 className="h1">Դարձեք Ucom-ի բաժանորդ Ձեր հեռախոսահամարով</h1>
                <div className="qyl">
                    <div className="dm">
                        <div className="mek">
                            1
                        </div>
                        <h2 className="h2">Լրացրեք դիմում հայտը</h2>
                    </div>
                    <div className="dm">
                        <div className="mek">
                            2
                        </div>
                        <h2 className="h2">1 աշխատանքային օրվա
                            ընթացքում Ձեր
                            հեռախոսահամարը
                            կտեղափոխվի Ucom ցանց
                        </h2>
                    </div>
                    <div className="dm">
                        <div className="mek">
                            3
                        </div>
                        <h2 className="h2">Տեղադրեք քարտը հեռախոսի մեջ և
                            վայելեք շփումը
                        </h2>
                    </div>
                </div>
                <div className="change">
                    <h3 className="h3">Բջջային համարի տեղափոխում</h3>
                    <p className="i">Ուզում եք միանալ Ucom-ին,բայց չե՞ք ցանկանում փոխել այլ օպերատորի Ձեր հեռախոսահամարը։Պարզապես լրացրեք անհրաժեշտ տվյալները ստորև,միացեք Ucom-ին։</p>
                    <div className="icon-1">
                        <i class="fa-regular fa-address-book"></i>
                        <h4 className="h4">Տեղափողվող համարների քանակը անսահմանափակ է</h4>
                    </div>
                    <div className="icon-1">
                        <i class="fa-solid fa-sim-card"></i>
                        <h4 className="h4">Համարը Ucom-ի ցանց տեղափոխելն անվճար է</h4>
                    </div>
                    <button className="btn-1">Միանալ</button>
                    <i class="fa-solid fa-circle-info"></i>
                    <h4 className="h-4">Ավելին</h4>
                </div>
            </div>
        </>
    )
}

export default User
