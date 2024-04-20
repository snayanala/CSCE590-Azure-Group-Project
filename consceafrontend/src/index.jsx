import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Login from './pages/Login/Login.jsx'
import Nav from './pages/Nav/Nav.jsx'
import Home from './pages/Home/Home.jsx'
import NoPage from './pages/NoPage/NoPage.jsx'
import Dashboard from './pages/Dashboard/Dashboard.jsx'
import Certificates from './pages/Certificates/Certificates.jsx'
import Profile from './pages/Profile/Profile.jsx'

// sets the navigation for the app
// LIKELY will not need to touch this unless changing/adding new route
export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />}/>

        <Route path="/App" element={<Nav />}>

          <Route index element={<Home />}/>
          <Route path="Dashboard" element={<Dashboard />}/>
          <Route path="Certificates" element={<Certificates />}/>
          <Route path="Profile" element={<Profile />}/>
          <Route path="*" element={<NoPage />}/>
          
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(App())