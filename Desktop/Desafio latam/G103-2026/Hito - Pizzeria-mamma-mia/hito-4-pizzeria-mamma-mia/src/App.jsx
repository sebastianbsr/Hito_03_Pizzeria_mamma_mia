import Home from "./components/Home";
import Footer from "./components/Footer";
import Navbar from "./components/NavBar";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";
export default function App() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />
      <Home />

      <div className="flex-grow-1">
        {/* <RegisterPage /> */}
        {/* <LoginPage /> */}
      </div>

      <Footer />
    </div>
  );
}