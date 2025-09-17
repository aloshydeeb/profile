import logo from './alaa.jpg';
import './App.css';
import Navbar from './componentes/Navbarnpm';
import Projects from './projects';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <>
              <header className="App-header">
                <div className="profile-container">
                  <div className="circle">
                    <img src={logo} className="App-logo" alt="alaa" />
                  </div>
                  <h1>ALaa Ahmad Deeb</h1>
                  <h2>Engineer at a remittance company</h2>
                  <p>alaaahmaddeeb60@gmail.com</p>
                  <p>+963952752398</p>
                  <button className="view-more-btn">
                    <Link to="/projects">عرض المزيد</Link>
                  </button>
                </div>
              </header>
              <footer className="App-footer">
                by alaa
              </footer>
            </>
          } />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;