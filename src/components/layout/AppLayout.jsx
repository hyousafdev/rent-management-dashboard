// ─── AppLayout ────────────────────────────────────────────────────────────────
// Sidebar (left) + Navbar (top) + page content (Outlet).
// Suspense yahan hai, is liye lazy page load hote waqt sirf content area mein skeleton aata hai.
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import PageSkeleton from '../common/PageSkeleton';

export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-surface-50 dark:bg-surface-950">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}