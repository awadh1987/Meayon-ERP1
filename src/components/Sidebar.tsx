import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Truck,
  FileSpreadsheet,
  Building2,
  TrendingDown,
  Sparkles,
  Database,
  ShieldCheck,
  Lock,
  Receipt,
} from 'lucide-react';

export type ActiveTab =
  | 'dashboard'
  | 'operations'
  | 'invoicing'
  | 'vouchers'
  | 'crushers'
  | 'transporters'
  | 'ai-insights'
  | 'executive-admin'
  | 'master-data';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const { currentUser, language, canAccessFinancials, kpis } = useApp();
  const isAr = language === 'ar';

  const menuItems = [
    {
      id: 'dashboard' as ActiveTab,
      labelAr: 'لوحة القيادة والمؤشرات',
      labelEn: 'Executive Dashboard',
      icon: LayoutDashboard,
      roles: ['Admin', 'COO', 'Accountant', 'Data_Entry', 'Guest'],
      badge: isAr ? 'رئيسي' : 'Core',
    },
    {
      id: 'operations' as ActiveTab,
      labelAr: 'قيد العمليات اليومية',
      labelEn: 'Daily Operations Entry',
      icon: Truck,
      roles: ['Admin', 'COO', 'Accountant', 'Data_Entry', 'Guest'],
      badge: null,
    },
    {
      id: 'invoicing' as ActiveTab,
      labelAr: 'الفواتير الضريبية للعملاء',
      labelEn: 'Customer Invoicing',
      icon: FileSpreadsheet,
      roles: ['Admin', 'COO', 'Accountant', 'Guest'],
      badge: 'ZATCA',
    },
    {
      id: 'vouchers' as ActiveTab,
      labelAr: 'سندات القبض والصرف',
      labelEn: 'Payment & Receipt Vouchers',
      icon: Receipt,
      roles: ['Admin', 'COO', 'Accountant'],
      badge: isAr ? 'سندات' : 'Vouchers',
    },
    {
      id: 'crushers' as ActiveTab,
      labelAr: 'حسابات الكسارات (دائن/مدين)',
      labelEn: 'Crusher Payables Ledger',
      icon: Building2,
      roles: ['Admin', 'COO', 'Accountant'],
      badge: null,
    },
    {
      id: 'transporters' as ActiveTab,
      labelAr: 'أداء الناقلين ورصد الفاقد',
      labelEn: 'Transporter Loss & Audit',
      icon: TrendingDown,
      roles: ['Admin', 'COO', 'Accountant', 'Data_Entry'],
      badge: isAr ? 'تتبع الفاقد' : 'Wastage',
    },
    {
      id: 'ai-insights' as ActiveTab,
      labelAr: 'الذكاء التشغيلي ومكافحة الاحتيال',
      labelEn: 'AI Operations & Audit',
      icon: Sparkles,
      roles: ['Admin', 'COO', 'Accountant'],
      badge: 'AI Suite',
    },
    {
      id: 'executive-admin' as ActiveTab,
      labelAr: 'لوحة الإدارة والاعتمادات',
      labelEn: 'Executive Approvals & Audit',
      icon: ShieldCheck,
      roles: ['Admin', 'COO'],
      badge: kpis.pendingApprovalsCount > 0 ? `${kpis.pendingApprovalsCount} ${isAr ? 'معلق' : 'Req'}` : null,
      highlight: true,
    },
    {
      id: 'master-data' as ActiveTab,
      labelAr: 'البيانات المرجعية والمستخدمين',
      labelEn: 'Master Data & Users',
      icon: Database,
      roles: ['Admin', 'COO'],
      badge: null,
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        id="app-sidebar-navigation"
        className={`fixed top-18 z-40 h-[calc(100vh-4.5rem)] w-68 border-r border-slate-200/80 bg-white transition-transform duration-300 lg:static lg:block ${
          isOpenMobile ? 'translate-x-0' : isAr ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between p-4">
          <div className="space-y-1">
            <div className="mb-3 px-3">
              <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {isAr ? 'القائمة الرئيسية' : 'Main Navigation'}
              </span>
            </div>

            {menuItems.map((item) => {
              const isAllowed = item.roles.includes(currentUser.role);
              const isActive = activeTab === item.id;
              const Icon = item.icon;

              if (!isAllowed) {
                return (
                  <div
                    key={item.id}
                    className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-slate-300 opacity-60"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-slate-300" />
                      <span className="text-xs font-semibold">
                        {isAr ? item.labelAr : item.labelEn}
                      </span>
                    </div>
                    <Lock className="h-3 w-3 text-slate-300" />
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-200'
                      : item.highlight
                      ? 'bg-amber-50/60 text-amber-900 hover:bg-amber-100/80 border border-amber-200/60'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-white' : item.highlight ? 'text-amber-600' : 'text-slate-500'}`} />
                    <span>{isAr ? item.labelAr : item.labelEn}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.highlight && kpis.pendingApprovalsCount > 0
                          ? 'bg-amber-500 text-white animate-pulse'
                          : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* User Role Card in Sidebar */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
            <div className="flex items-center gap-2.5">
              <img
                src={
                  currentUser.avatar ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
                }
                alt={currentUser.fullName}
                className="h-9 w-9 rounded-xl object-cover ring-2 ring-indigo-500/20"
              />
              <div className="overflow-hidden">
                <p className="truncate text-xs font-black text-slate-900">
                  {currentUser.fullNameAr || currentUser.fullName}
                </p>
                <div className="flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-bold text-indigo-700">
                    {currentUser.role === 'Admin'
                      ? 'المدير التنفيذي CEO'
                      : currentUser.role === 'COO'
                      ? 'المدير التنفيذي للعمليات COO'
                      : currentUser.role === 'Accountant'
                      ? 'المحاسب المالي'
                      : currentUser.role === 'Data_Entry'
                      ? 'مدخل بيانات العمليات'
                      : 'بوابة العميل / مدقق'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
