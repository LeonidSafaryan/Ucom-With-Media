function User() {
    return (
        <div className="py-12 px-4 sm:px-6 lg:px-20">
            <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold text-center">
                Դարձեք Ucom-ի բաժանորդ Ձեր հեռախոսահամարով
            </h1>

            <div className="flex flex-col lg:flex-row justify-center items-start gap-6 mt-8">
                <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
                    <div className="w-12 h-12 bg-[rgba(11,217,18,0.2)] text-[25px] flex items-center justify-center rounded-full mb-3">
                        1
                    </div>
                    <h2 className="text-lg sm:text-xl font-medium">Լրացրեք դիմում հայտը</h2>
                </div>

                <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
                    <div className="w-12 h-12 bg-[rgba(11,217,18,0.2)] text-[25px] flex items-center justify-center rounded-full mb-3">
                        2
                    </div>
                    <h2 className="text-lg sm:text-xl font-medium">
                        1 աշխատանքային օրվա ընթացքում Ձեր հեռախոսահամարը կտեղափոխվի Ucom ցանց
                    </h2>
                </div>

                <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
                    <div className="w-12 h-12 bg-[rgba(11,217,18,0.2)] text-[25px] flex items-center justify-center rounded-full mb-3">
                        3
                    </div>
                    <h2 className="text-lg sm:text-xl font-medium">
                        Տեղադրեք քարտը հեռախոսի մեջ և վայելեք շփումը
                    </h2>
                </div>
            </div>


            <div className="mt-10 bg-gray-50 p-6 rounded-2xl shadow-md">
                <h3 className="text-xl font-semibold mb-2">Բջջային համարի տեղափոխում</h3>
                <p className="text-gray-500 mb-4">
                    Ուզում եք միանալ Ucom-ին, բայց չե՞ք ցանկանում փոխել այլ օպերատորի Ձեր հեռախոսահամարը։
                    Պարզապես լրացրեք անհրաժեշտ տվյալները ստորև, միացեք Ucom-ին։
                </p>

                <div className="flex items-center gap-3 mb-2">
                    <i className="fa-regular fa-address-book text-green-500"></i>
                    <p className="text-gray-600">Տեղափողվող համարների քանակը անսահմանափակ է</p>
                </div>

                <div className="flex items-center gap-3 mb-4">
                    <i className="fa-solid fa-sim-card text-green-500"></i>
                    <p className="text-gray-600">Համարը Ucom-ի ցանց տեղափոխելն անվճար է</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <button className="w-full sm:w-[150px] h-[50px] bg-[rgb(11,217,18)] text-white text-lg rounded-lg">
                        Միանալ
                    </button>
                    <div className="flex items-center gap-2 text-gray-600 cursor-pointer">
                        <i className="fa-solid fa-circle-info"></i>
                        <span>Ավելին</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default User;
