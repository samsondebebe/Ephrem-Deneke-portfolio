import { useCallback, useState } from 'react';
import './index.css';
import './App.css';
import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import Work from './components/Work/Work';
import ColorLab from './components/ColorLab/ColorLab';
import Services from './components/Services/Services';
import About from './components/About/About';
import Contact from './components/About/Contact';
import VideoModal from './components/Modal/VideoModal';
import projects from './data/projects';

function App() {
  const [openId, setOpenId] = useState(null);

  const openProject = useCallback((id) => setOpenId(id), []);
  const closeProject = useCallback(() => setOpenId(null), []);

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero onOpenProject={openProject} />
        <Work onOpenProject={openProject} />
        <ColorLab />
        <Services />
        <About />
        <Contact />
      </main>

      {openId && (
        <VideoModal
          projects={projects}
          projectId={openId}
          onNavigate={setOpenId}
          onClose={closeProject}
        />
      )}
    </>
  );
}

export default App;
