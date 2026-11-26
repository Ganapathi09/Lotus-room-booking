import './App.css';
import Navigation from './components/Navigation';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Homescreen from './screens/Homescreen';
import Bookingscreen from './screens/Bookingscreen';
import Registerscreen from './screens/Registerscreen';
import Loginscreen from './screens/Loginscreen';
import Home from './components/Home';
import About from './components/About';
import Profilescreen from './screens/Profilescreen';
import Adminscreen from './AdminDetails/Adminscreen';
import Footer from "./components/Footer"; 

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Navbar */}
        <Navigation />

        {/* Main Content */}
        <main>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/About' element={<About />} />
            <Route path='/Bookings' element={<Homescreen />} />
            <Route path='/book/:roomid/:fromDate/:toDate' element={<Bookingscreen />} />
            <Route path='/register' element={<Registerscreen />} />
            <Route path='/login' element={<Loginscreen />} />
            <Route path='/DashBoard' element={<Profilescreen />} />
            <Route path='/admin' element={<Adminscreen />} /> 
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
