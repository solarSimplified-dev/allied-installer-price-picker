import React from 'react';
import { AppProvider } from './context/AppContext';
import AdminPanel from './components/AdminPanel';
import PricingSlider from './components/PricingSlider';
import CashFlowSimulator from './components/CashFlowSimulator';
import ValueProposition from './components/ValueProposition';
import ErrorBoundary from './components/ErrorBoundary';

function AppContent() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* First row: Admin Panel and Price Picker side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 h-full">
        <AdminPanel />
        <PricingSlider />
      </div>

      {/* Second row: Cash Flow Simulator and Value Proposition side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        <CashFlowSimulator />
        <ValueProposition />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ErrorBoundary>
  );
}
