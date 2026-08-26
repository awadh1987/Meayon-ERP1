import React from 'react';
import { BrandConfig } from '../types';

interface OfficialLetterheadFooterProps {
  brandConfig: BrandConfig;
  isAr?: boolean;
  pageNumberText?: string;
}

export const OfficialLetterheadFooter: React.FC<OfficialLetterheadFooterProps> = ({
  brandConfig,
  isAr = true,
  pageNumberText,
}) => {
  return (
    <div
      id="official-letterhead-footer"
      className="official-footer-print mt-8 border-t border-slate-300 pt-4 text-center text-[10px] text-slate-500"
    >
      <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <div className="text-right">
          <p className="font-semibold text-slate-700">
            {brandConfig.addressAr || 'الرياض - المملكة العربية السعودية - طريق مكة المكرمة'}
          </p>
          <p className="text-slate-500">
            هاتف: <span className="font-mono">{brandConfig.phone || '+966 11 482 9900'}</span> | البريد:{' '}
            <span className="font-mono">{brandConfig.email || 'billing@meayon.sa'}</span>
          </p>
        </div>

        <div className="text-center sm:text-left">
          <p className="font-mono text-indigo-900 font-bold">
            {brandConfig.bankNameAr} | IBAN: {brandConfig.iban}
          </p>
          {pageNumberText && (
            <p className="text-[9px] text-slate-400 font-medium">{pageNumberText}</p>
          )}
        </div>
      </div>

      <div className="mt-2 text-[9px] text-slate-400 border-t border-slate-100 pt-1">
        {isAr
          ? 'وثيقة رسمية معتمدة إلكترونياً صادرة من نظام ميون لإدارة النقل والتوريد (Meayon ERP) • خاضعة لأنظمة هيئة الزكاة والضريبة والجمارك (ZATCA)'
          : 'Official verified electronic document issued by Meayon Transport ERP system • Compliant with ZATCA regulations'}
      </div>
    </div>
  );
};
