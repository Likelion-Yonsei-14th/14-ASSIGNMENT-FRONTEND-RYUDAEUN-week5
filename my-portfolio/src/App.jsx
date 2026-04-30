import './App.css';

import Home from './components/Home';
import ScrollToTop from './components/ScrollToTop'; 
import IntroEditor from './components/IntroEditor';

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