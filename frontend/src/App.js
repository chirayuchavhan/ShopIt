import "./App.css";
import {BrowserRouter as Router , Routes } from "react-router-dom";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import {Toaster} from "react-hot-toast"
import useUserRoutes from "./components/routes/userRoutes.jsx";
import useAdminRoutes from "./components/routes/adminRoutes.jsx";


function App() {

  const userRoutes = useUserRoutes();
  const adminRoutes = useAdminRoutes();
  return (
    <Router>
    <div className="App">
      <Toaster position="top-center"/>
      <Header />
      <div classname="container">
        <Routes>
            {userRoutes}
            {adminRoutes}
        </Routes>
      </div>
      <Footer />
    </div>
    </Router>
  );
}

export default App;
