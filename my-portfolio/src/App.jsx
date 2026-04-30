import './App.css';

import Home from './Components/Home';
import ScrollToTop from './Components/ScrollToTop'; 
import IntroEditor from './Components/IntroEditor';

function App() {
  return (
    <>
      <header>
        <div className="navbar">
          <div className="title">류다은 포트폴리오</div>
        </div>
      </header>

      <main className="home-page">
        <Home />
        <IntroEditor />
      </main>

      <ScrollToTop />
    </>
  );
}

export default App;