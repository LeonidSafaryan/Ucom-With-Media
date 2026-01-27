
function New() {
    return (
        <>
            <div className="newSection">
                <div className="flex justify-between text-2xl ml-[50px] mt-[50px]">
                    <h1>Նորություններ Ucom-ից</h1>
                    <p>Տեսնել բոլորը <i class="fa-solid fa-chevron-right"></i></p>
                </div>
                <div className="flex flex-row justify-center items-center gap-[30px] ml-[50px] mt-[30px] mb-[50px]">
                    <div>
                        <img src="https://www.ucom.am/storage/files/zovuni-unity-900x600.jpg-880x_-quality(75)-webp(80)-o(jpg).webp?token=22dabbb8a9282dc4f0c2cd0b2576c640" className="rounded-lg" width="400" />
                        <p className="gray">Հունվար 19,2026</p>
                        <h5>Ucom-ի ֆիքսված կապի ցանցի ծառայությունները<br /> հասանելի են Զովունիում</h5>
                    </div>
                    <div className="newDiv">
                        <img src="https://www.ucom.am/storage/files/hecttor-01.jpg-880x_-quality(75)-webp(80)-o(jpg).webp?token=18f9396558588cc7963ef516e89770b7" className="rounded-lg" width="400" />
                        <p className="gray">Հունվար 13,2026</p>
                        <h5>Ucom-ը ներդնում է Hecttor AI-ը՝ բարձրացնելու<br />    զանգերի կենտրոնի հաղորդակցության որակը</h5>
                    </div>
                    <div className="newDiv">
                        <img src="https://www.ucom.am/storage/files/tigran-mets-900x600.jpg-880x_-quality(75)-webp(80)-o(jpg).webp?token=ecf173a1d002a0b4118d575d6ad4011c" className="rounded-lg" width="400" />
                        <p className="gray">Դեկտեմբեր 26,2025</p>
                        <h5>Վերաբացվեց Ucom-ի վաճառքի և սպասարկման <br /> կենտրոնը Տիգրան Մեծի պողոտայում</h5>
                    </div>
                </div>
            </div>
        </>
    )
}

export default New