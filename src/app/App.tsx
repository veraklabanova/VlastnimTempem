import { BrowserRouter, Routes, Route } from 'react-router';
import { LandingPage } from './components/LandingPage';
import { CaregiverAssessment } from './components/CaregiverAssessment';
import { CaregiverTopicSelection } from './components/CaregiverTopicSelection';
import { CaregiverResult } from './components/CaregiverResult';
import { SeniorQuizStep } from './components/SeniorQuizStep';
import { SeniorTopicSelection } from './components/SeniorTopicSelection';
import { SeniorResult } from './components/SeniorResult';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* Caregiver Path */}
        <Route path="/caregiver/assessment" element={<CaregiverAssessment />} />
        <Route path="/caregiver/topics" element={<CaregiverTopicSelection />} />
        <Route path="/caregiver/result" element={<CaregiverResult />} />
        
        {/* Senior Path */}
        <Route path="/senior/quiz/:step" element={<SeniorQuizStep />} />
        <Route path="/senior/topics" element={<SeniorTopicSelection />} />
        <Route path="/senior/result" element={<SeniorResult />} />
      </Routes>
    </BrowserRouter>
  );
}
