function PayOnline() {
    return (
        <>
            <div className="w-full h-[500px] flex justify-center items-center">
                <div className="bg-no-repeat bg-[auto_116px] bg-right-bottom w-[650px] h-[350px] bg-[url('https://www.ucom.am/images/pay_section_bg.png')]">
                    <div>
                        <h2 className="text-[40px] mb-5">Լիցքավորեք Ձեր հաշիվն առցանց</h2>
                        <p>Մուտքագրեք Ձեր Ucom շարժական կամ ֆիքսված ծառայությունների համարը:</p>
                    </div>
                    <p className="inline-block mt-2.5 border-b-2 border-b-[rgb(11,217,18)] border-solid">Հեռախոսահամար</p>
                    <p className="inline-block ml-5 mt-2.5 border-b-2 border-b-[gray] border-solid">ID</p>
                    <div className=" flex flex-row mt-[30px]">
                        <div className="relative text-center w-[50px] h-[25px] bg-[gray] p-[25px] rounded-tl-[10px] rounded-bl-[10px] rounded-[5px]">
                            <p className="absolute top-3 right-2.5">+374</p>
                        </div>
                        <input type="text" placeholder="xx xxx xxx" className="w-[250px] h-[50px] border text-xl pl-2.5 rounded-tr-[10px] rounded-br-[10px] border-solid border-[gray]  " />
                        <button className="w-[150px] h-[75px] border text-xl ml-[15px] rounded-[10px] border-solid border-[rgb(11,217,18)]"><i class="fa-solid fa-wallet"></i>
                            Վճարել
                        </button>
                    </div>
                    <img class="payment_methods" src="https://www.ucom.am/images/payment_methods.svg" width="153" height="40"></img>
                </div>
                <div className="mb-35">
                    <div>
                        <h2 className="text-[40px] mb-5">Ucom հավելվածներ</h2>
                        <p>Բացահայտեք հարմարավետության նոր ձևաչափ մեր<br /> նորարարական բջջային հավելվածների միջոցով։</p>
                    </div>
                    <div>
                        <div className="flex">
                            <div className="mr-10">
                                <img src="https://www.ucom.am/storage/files/rectangle-513-1-96x_-quality(75)-webp(80).png?token=710d0a011120397ac9e7aca2c33f7a4a" width="50" height="50" />
                                <h2>Ucom</h2>
                            </div>
                            <div>
                                <img src="https://www.ucom.am/storage/files/285x285-96x_-quality(75)-webp(80).png?token=934e2bcc0b8db2e3de709370d6d9de0c" width="50" height="50"></img>
                                <h2>Uplay</h2>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="mr-10">
                                <img src="https://www.ucom.am/storage/files/new-upay.svg" width="50" height="50" />
                                <h2>UPay</h2>
                            </div>
                            <div>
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
