import Header from '../mainfile/header.jsx';
import Footer from '../mainfile/footer.jsx';
import FirstSlider from '../mainfile/firstSlider.jsx';
import SecondSlider from '../mainfile/secondSlider.jsx';
import Offers from '../mainfile/offers.jsx';
import PayOnline from '../mainfile/payOnline.jsx';
import User from '../mainfile/user.jsx';
import BaniHamar from '../MainFile/baniHamar.jsx';
import New from '../mainfile/new.jsx'; 

function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      <Header />
      <div className="max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <FirstSlider />
        <SecondSlider />
        <Offers />
        <PayOnline />
        <User />
        <BaniHamar />
        <New />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
