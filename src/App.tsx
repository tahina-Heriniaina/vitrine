import { BrowserRouter as Router,Routes,Route   } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../src/store/store';
import Header from './component/layout/Header';
import Footer from './component/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Cars from './pages/Cars';



function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className='flex-grow'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cars" element={<Cars />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>

          </main>
          <Footer />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
