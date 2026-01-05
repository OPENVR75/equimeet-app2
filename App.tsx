
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MeetingPage from './pages/MeetingPage';
import Header from './components/Header';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <HashRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/meeting/:meetingId" element={<MeetingPage />} />
          </Routes>
        </HashRouter>
      </main>
    </div>
  );
}

export default App;
