import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import Pizza from "./components/Pizza";
// import Cart from "./components/Cart";
// import Home from "./components/Home";
// import RegisterPage from "./components/RegisterPage";
// import LoginPage from "./components/LoginPage";

function App() {
  return (
    <div>
      <Navbar />
      {/* <Home /> */}
      {/* <RegisterPage /> */}
      {/* <LoginPage /> */}
      {/* <Cart /> */}
      <Pizza />
      <Footer />
    </div>
  );
}

export default App;
