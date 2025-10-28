import Navigation from './components/Navigation';
import About from './components/About';
import MyApproach from './components/MyApproach';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Timeline from './components/Timeline';
import './index.css';

function App() {
  return (
    <div className="App">
      <Navigation />
      <main>
        <About />
        <Timeline />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;