import './Home.css';

import { useState } from 'react';

function Home() {
  const [tab, setTab] = useState('Home');

  return (
    <div className='home'>

    <div className="tabbtn">
        <button onClick={() => setTab('Home')}>Home</button>
        <button onClick={() => setTab('About')}>About</button>
        <button onClick={() => setTab('Project')}>Project</button>
      </div>

    <div className='content'>
      {tab === 'About' && <p className='About'>안녕하세요! 저는 프론트엔드 개발자입니다.</p>}
      {tab === 'Project' && <p className='Project'>제가 만든 프로젝트를 소개합니다.</p>}
    </div>

    </div>
  );
}

export default Home;