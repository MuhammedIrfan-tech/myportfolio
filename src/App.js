import './App.css';
import Details from './components/Details';
import Heads from './components/Heads';
import Projects from './components/Projects';
import Sidebar from './components/Sidebar';
import Skills from './components/Skills';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Heads />
        <Skills />
        <Details />
        <Sidebar />

        <Routes>
          <Route path="/project" element={<Projects />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
