import Header from "../rFile/header.jsx";
import MainMas from "../rFile/mainMas.jsx";
import Tips from "../rFile/tips.jsx";
import UTravel from "../rFile/uTravel.jsx";
import News from "../rFile/news.jsx"
import Footer from "../rFile/footer.jsx"
function Rouming() {
  return (
    <div className="w-full overflow-x-hidden">
      <Header />
      <MainMas />
      <Tips />
      <UTravel />
      <News />
      <Footer />
    </div>
  );
}

export default Rouming;
