import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from './components/public/PublicLayout';
import { DetailPage } from './components/public/DetailPage';
import { Home } from './components/public/Home';

const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then(module => ({ default: module.AdminLayout })));
const Dashboard = lazy(() => import('./components/admin/Dashboard').then(module => ({ default: module.Dashboard })));
const KnowledgeBase = lazy(() => import('./components/admin/KnowledgeBase').then(module => ({ default: module.KnowledgeBase })));
const TripPlanner = lazy(() => import('./components/public/chat/ChatWidget').then(module => ({ default: module.ChatWidget })));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes with PublicTheme */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="destinations/:slug" element={<DetailPage type="destination" />} />
          <Route path="trip-ideas/:slug" element={<DetailPage type="trip" />} />
          <Route path="planner" element={<Suspense fallback={<p role="status">Loading the trip planner…</p>}><TripPlanner /></Suspense>} />
        </Route>

        {/* Admin Routes with AdminTheme */}
        <Route path="/admin" element={<Suspense fallback={<p role="status">Loading administration…</p>}><AdminLayout /></Suspense>}>
          <Route index element={<Dashboard />} />
          <Route path="knowledge-base" element={<KnowledgeBase />} />
          {/* Add more routes here as we build them */}
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
