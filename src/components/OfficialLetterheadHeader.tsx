import React from 'react';
import { BrandConfig } from '../types';
import { BrandLogo } from './BrandLogo';

interface OfficialLetterheadHeaderProps {
  brandConfig: BrandConfig;
  documentTypeAr?: string;
  documentTypeEn?: string;
  documentNumber?: string;
  issueDate?: string;
  isAr?: boolean;
}

export const OfficialLetterheadHeader: React.FC<OfficialLetterheadHeaderProps> = ({
  brandConfig,
  documentTypeAr = 'فاتورة ضريبية معتمدة',
  documentTypeEn = 'TAX INVOICE',
  documentNumber,
  issueDate,
  isAr = true,
}) => {
  return (
    <div
      id="official-letterhead-header"
      className="official-letterhead-print border-b-2 border-slate-900 pb-5"
    >
      {/* Top Banner Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        {/* Right side in RTL (Company Logo & Bilingual Name) */}
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-950 p-2 shadow-xs">
            <BrandLogo size="md" showText={false} />
          </div>

          <div>
            <h1 className="text-base font-black text-slate-950 sm:text-lg">
              {brandConfig.companyNameAr || 'شركة ميون الاقتصادية للمقاولات المحدودة'}
            </h1>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              {brandConfig.companyNameEn || 'MYON ECONOMIC CONTRACTING CO. LTD.'}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 text-[11px] text-slate-600">
              <span>
                س.ت (CR): <strong className="font-mono text-slate-900">{brandConfig.crNumber || '1010884920'}</strong>
              </span>
              <span className="text-slate-300">•</span>
              <span>
                الرقم الضريبي (VAT): <strong className="font-mono text-slate-900">{brandConfig.taxNumber || '310294819200003'}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Left side in RTL (Document Badge & Identification) */}
        <div className="flex flex-col items-start text-right sm:items-end">
          <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-1.5 text-white shadow-xs">
            <span className="text-xs font-black tracking-wide">
              {isAr ? documentTypeAr : documentTypeEn}
            </span>
          </div>

          {documentNumber && (
            <div className="mt-2 text-xs space-y-0.5">
              <p className="text-slate-500 font-medium">
                {isAr ? 'الرقم المرجعي:' : 'Ref Number:'}{' '}
                <strong className="font-mono text-indigo-950 font-bold">{documentNumber}</strong>
              </p>
              {issueDate && (
                <p className="text-slate-500 text-[11px]">
                  {isAr ? 'تاريخ التوثيق:' : 'Issue Date:'}{' '}
                  <strong className="text-slate-800">{issueDate}</strong>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
