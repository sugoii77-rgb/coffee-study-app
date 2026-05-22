import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Browse from './pages/Browse';
import WorldMap from './pages/WorldMap';
import Quiz from './pages/Quiz';
import Flashcard from './pages/Flashcard';

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/map" element={<WorldMap />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/flashcard" element={<Flashcard />} />
      </Routes>
    </BrowserRouter>
  );
}
