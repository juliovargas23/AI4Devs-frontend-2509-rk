import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import AddCandidate from './components/AddCandidateForm';
import RecruiterDashboard from './components/RecruiterDashboard';
import Positions from './components/Positions';
import Position from './pages/Position/Position';

const App = () => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<RecruiterDashboard />} />
        <Route path="/add-candidate" element={<AddCandidate />} />
        <Route path="/positions" element={<Positions />} />
        <Route path="/position/:id" element={<Position />} />
        <Route path="*" element={<Navigate to="/positions" replace />} />
      </Routes>
    </div>
  );
};

export default App;
