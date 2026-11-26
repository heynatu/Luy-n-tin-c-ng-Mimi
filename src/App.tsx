import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/layout/Navbar';
import { HomePage } from './pages/HomePage';
import { GradeOverviewPage } from './pages/GradeOverviewPage';
import { BadgesPage } from './pages/BadgesPage';
import { MousePracticePage } from './pages/grade3/MousePracticePage';
import { Typing10FingersPage } from './pages/grade3/Typing10FingersPage';
import { VietnameseTypingPage } from './pages/grade4/VietnameseTypingPage';
import { FileExplorerPage } from './pages/grade4/FileExplorerPage';
import { InternetSafetyPage } from './pages/grade4/InternetSafetyPage';
import { WordShortcutsPage } from './pages/grade5/WordShortcutsPage';
import { BlockCodingPage } from './pages/grade5/BlockCodingPage';
import { RocketTypingPage } from './pages/grade5/RocketTypingPage';

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-[#FFFDF7] text-slate-800">
          <Navbar />

          <main className="flex-1 pb-12">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/huy-hieu" element={<BadgesPage />} />

              {/* Khối Lớp 3 */}
              <Route path="/lop-3" element={<GradeOverviewPage grade={3} />} />
              <Route path="/lop-3/chuot" element={<MousePracticePage />} />
              <Route path="/lop-3/ban-phim" element={<Typing10FingersPage />} />

              {/* Khối Lớp 4 */}
              <Route path="/lop-4" element={<GradeOverviewPage grade={4} />} />
              <Route path="/lop-4/tieng-viet" element={<VietnameseTypingPage />} />
              <Route path="/lop-4/tep-thu-muc" element={<FileExplorerPage />} />
              <Route path="/lop-4/an-toan-mang" element={<InternetSafetyPage />} />

              {/* Khối Lớp 5 */}
              <Route path="/lop-5" element={<GradeOverviewPage grade={5} />} />
              <Route path="/lop-5/soan-thao" element={<WordShortcutsPage />} />
              <Route path="/lop-5/lap-trinh" element={<BlockCodingPage />} />
              <Route path="/lop-5/dua-ten-lua" element={<RocketTypingPage />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <footer className="border-t border-amber-200/70 bg-white/80 py-5 text-center text-xs font-semibold text-slate-500">
            <div className="mx-auto max-w-6xl px-4">
              Tin Học Vui · Thực hành Tin học Tiểu học chuẩn GDPT 2018 (Lớp 3, Lớp 4, Lớp 5)
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </ProgressProvider>
  );
}
