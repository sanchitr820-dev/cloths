//import logo from './logo.svg';
import './App.css';
import ContactPage from './components/ContactPage';
//import Footer from './components/Footer';
import Header from './components/Header';
import LandingPage from './components/LandingPage';

function App() {
  return (
    
    <div className="App">
      <Header/>
      <LandingPage/>
      <ContactPage />
    </div>
  );
}

export default App;

