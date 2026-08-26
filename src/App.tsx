import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { DashboardView } from './views/DashboardView';
import { OperationsLogView } from './views/OperationsLogView';
import { CustomerInvoicingView } from './views/CustomerInvoicingView';
import { CrusherLedgerView } from './views/CrusherLedgerView';
import { TransporterPerformanceView } from './views/TransporterPerformanceView';
import { AIOperationsView } from './views/AIOperationsView';
import { ExecutiveAdminView } from './views/ExecutiveAdminView';
import { MasterDataView } from './views/MasterDataView';
import { FinancialVouchersView } from './views/FinancialVouchersView';
import { LoginView } from './views/LoginView';
import { PublicSharedInvoiceView } from './views/PublicSharedInvoiceView';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { ExportPrintModal, ExportDocType } from './components/ExportPrintModal';
import { Menu, X, Sparkles, Scale } from 'lucide-react';

function AppContent() {
  const { language, currentUser } = useApp();
  const isAr = language === 'ar';

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isExportPrintModalOpen, setIsExportPrintModalOpen] = useState(false);

  // Derive default document type based on current active tab
  const defaultDocTypeForTab: ExportDocType = React.useMemo(() => {
    switch (activeTab) {
      case 'operations':
        return 'daily-operations';
      case 'invoicing':
        return 'vat-invoice';
      case 'crushers':
        return 'crusher-statement';
      case 'transporters':
        return 'transporter-shrinkage';
      case 'vouchers':
        return 'financial-vouchers';
      default:
        return 'vat-invoice';
    }
  }, [activeTab]);

  // Check URL for public shared invoice link (?shared_invoice=INV-2026-08-1048&token=...)
  const [sharedInvoiceParams, setSharedInvoiceParams] = useState<{
    invoiceNumber: string;
    token?: string;
  } | null>(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const sharedInv = urlParams.get('shared_invoice');
      const token = urlParams.get('token') || undefined;
      if (sharedInv) {
        return { invoiceNumber: sharedInv, token };
      }
    }
    return null;
  });

  // If a public shared invoice link was accessed, render the standalone auditor view
  if (sharedInvoiceParams) {
    return (
      <PublicSharedInvoiceView
        invoiceNumber={sharedInvoiceParams.invoiceNumber}
        token={sharedInvoiceParams.token}
        onBackToPortal={() => {
          // Clear query params and show login/portal
          window.history.replaceState({}, document.title, window.location.pathname);
          setSharedInvoiceParams(null);
        }}
      />
    );
  }

  if (!isLoggedIn) {
    return <LoginView onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onNavigateToTab={(tab) => setActiveTab(tab)} />;
      case 'operations':
        return <OperationsLogView />;
      case 'invoicing':
        return <CustomerInvoicingView />;
      case 'vouchers':
        return <FinancialVouchersView />;
      case 'crushers':
        return <CrusherLedgerView />;
      case 'transporters':
        return <TransporterPerformanceView />;
      case 'ai-insights':
        return <AIOperationsView />;
      case 'executive-admin':
        return <ExecutiveAdminView />;
      case 'master-data':
        return <MasterDataView />;
      default:
        return <DashboardView onNavigateToTab={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div
      id="meayon-erp-app-root"
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-indigo-500 selection:text-white relative"
    >
      {/* Top Corporate Navbar */}
      <Navbar
        onOpenAIModal={() => setIsAIChatOpen(true)}
        onOpenExportPrintModal={() => setIsExportPrintModalOpen(true)}
        onLogout={() => setIsLoggedIn(false)}
      />

      <div className="flex">
        {/* Responsive Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {/* Mobile Menu Toggle Bar */}
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-xs"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>{isAr ? 'القائمة الرئيسية' : 'Menu'}</span>
            </button>

            <span className="text-xs font-black text-indigo-700">
              {brandConfigCompanyName(language)}
            </span>
          </div>

          {/* Current Active View Component */}
          {renderActiveView()}
        </main>
      </div>

      {/* Global Live Preview & Print/Export Modal */}
      <ExportPrintModal
        isOpen={isExportPrintModalOpen}
        onClose={() => setIsExportPrintModalOpen(false)}
        initialDocType={defaultDocTypeForTab}
      />

      {/* Persistent AI Assistant Widget */}
      <AIAssistantWidget
        isOpenExternal={isAIChatOpen}
        onCloseExternal={() => setIsAIChatOpen(false)}
        onNavigateToTab={(tab) => {
          setActiveTab(tab);
          setIsAIChatOpen(false);
        }}
      />
    </div>
  );
}

function brandConfigCompanyName(lang: 'ar' | 'en') {
  return lang === 'ar' ? 'شركة ميون للمقاولات المحدودة' : 'MYON ECONOMIC CONTRACTING CO. LTD.';
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
