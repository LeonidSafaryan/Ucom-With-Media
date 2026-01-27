
function User() {
    return (
        <>
            <div className="mt-[50px] ml-[100px]">
                <h1 className="text-[40px] text-center">Դարձեք Ucom-ի բաժանորդ Ձեր հեռախոսահամարով</h1>
                <div className="flex items-center h-[400px] ml-[100px] mt-[30px]">
                    <div className="w-[350px] h-[200px] ml-[50px] rounded-[15px] border-[0.1px] border-solid border-[lightgray]">
                        <div className="w-[50px] h-[50px] bg-[rgba(11,217,18,0.2)] flex justify-center items-center text-[25px] ml-5 rounded-[100%]">
                            1
                        </div>
                        <h2 className="text-xl ml-5 mt-2.5">Լրացրեք դիմում հայտը</h2>
                    </div>
                    <div className="w-[350px] h-[200px] ml-[50px] rounded-[15px] border-[0.1px] border-solid border-[lightgray]">
                        <div className="w-[50px] h-[50px] bg-[rgba(11,217,18,0.2)] flex justify-center items-center text-[25px] ml-5 rounded-[100%]">
                            2
                        </div>
                        <h2 className="text-xl ml-5 mt-2.5">1 աշխատանքային օրվա
                            ընթացքում Ձեր
                            հեռախոսահամարը
                            կտեղափոխվի Ucom ցանց
                        </h2>
                    </div>
                    <div className="w-[350px] h-[200px] ml-[50px] rounded-[15px] border-[0.1px] border-solid border-[lightgray]">
                        <div className="w-[50px] h-[50px] bg-[rgba(11,217,18,0.2)] flex justify-center items-center text-[25px] ml-5 rounded-[100%]">
                            3
                        </div>
                        <h2 className="text-xl ml-5 mt-2.5">Տեղադրեք քարտը հեռախոսի մեջ և
                            վայելեք շփումը
                        </h2>
                    </div>
                </div>
                <div className="change">
                    <h3 className="h3">Բջջային համարի տեղափոխում</h3>
                    <p className="text-[gray] mt-2.5">Ուզում եք միանալ Ucom-ին,բայց չե՞ք ցանկանում փոխել այլ օպերատորի Ձեր հեռախոսահամարը։Պարզապես լրացրեք անհրաժեշտ տվյալները ստորև,միացեք Ucom-ին։</p>
                    <div className="flex flex-row w-full mt-2.5">
                        <i class="fa-regular fa-address-book"></i>
                        <h4 className="text-[gray]">Տեղափողվող համարների քանակը անսահմանափակ է</h4>
                    </div>
                    <div className="flex flex-row w-full mt-2.5">
                        <i class="fa-solid fa-sim-card"></i>
                        <h4>Համարը Ucom-ի ցանց տեղափոխելն անվճար է</h4>
                    </div>
                    <button className="w-[85px] h-[60px] bg-[rgb(11,217,18)] text-xl ml-[25px] rounded-[10px]">Միանալ</button>
                    <i class="fa-solid fa-circle-info"></i>
                    <h4 className="inline-block">Ավելին</h4>
                </div>
            </div>
        </>
    )
}

export default User
