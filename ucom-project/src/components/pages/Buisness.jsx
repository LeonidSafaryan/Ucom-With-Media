import Header from "../bFile/header.jsx";
import FirstSlider from "../bFile/firstSlider.jsx";
import SecondSlider from "../bFile/secondSlider.jsx";
import Offers from "../bFile/offers.jsx";
import Footer from "../bFile/footer.jsx"
function Buisness() {
    return (
        <div className="w-full overflow-x-hidden bg-black">
            <Header />
            <FirstSlider />
            <SecondSlider />
            <Offers />
            <Footer />
        </div>
    );
}

export default Buisness;