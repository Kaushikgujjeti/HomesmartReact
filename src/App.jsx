import WelcomePage from "./pages/WelcomePage.jsx";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout.jsx";
import MainPage from "./pages/MainPage.jsx";
import Login from "./pages/Login.jsx";
import About from "./pages/About.jsx";
import Register from "./pages/Register.jsx";
import Contact from "./pages/Contact.jsx";
import Product from "./pages/Product.jsx";
import Demo1 from "./components/Demo1.jsx";
import UserInfoProvider from "./providers/UserInfoProviders.jsx";
import LinkProvider from "./providers/LinkProvider.jsx";
import Logout from "./components/Logout.jsx";
import DemoEr from "./pages/DemoEr.jsx";
import Demo5 from "./pages/Demo5.jsx";

function App() {
  return (
    <>
      <LinkProvider>
        <UserInfoProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<MainPage />} />
              <Route path="home" element={<MainPage />} />
              <Route path="product/:id" element={<Product />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="logout" element={<Logout />} />
            </Route>
            <Route path="demo" element={<DemoEr />} />
            <Route path="demo5" element={<Demo5 />} />
            {/* <Route path="demo1" element={<Demo1 />} /> */}
          </Routes>
        </UserInfoProvider>
      </LinkProvider>
    </>
  );
}

export default App;
