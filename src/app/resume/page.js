'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { profile } from '@/lib/profile';

function useLanguage() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const readLang = () => setLang(localStorage.getItem('lang') || 'en');
    readLang();
    window.addEventListener('langChange', readLang);
    window.addEventListener('storage', readLang);
    return () => {
      window.removeEventListener('langChange', readLang);
      window.removeEventListener('storage', readLang);
    };
  }, []);

  return lang;
}

export default function ResumePage() {
  const lang = useLanguage();

  return (
    <div className="soft-section min-h-screen py-10">
      <div className="section-shell max-w-5xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="text-sm font-semibold text-gray-600 transition-colors hover:text-primary dark:text-gray-300 dark:hover:text-blue-300"
          >
            {lang === 'zh' ? '返回首页' : 'Back to Home'}
          </Link>
          <a
            href={profile.resumePdf}
            download="Renxiang_Chu_CV_EN.pdf"
            className="button-primary"
          >
            {lang === 'zh' ? '下载英文简历（PDF）' : 'Download CV (PDF)'}
          </a>
        </div>

        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl text-gray-950 dark:text-white">{lang === 'zh' ? '储任翔 · 英文简历' : 'Renxiang Chu · CV'}</h1>
          <time dateTime="2026-12-16" className="text-sm text-gray-600 dark:text-gray-300">{lang === 'zh' ? '更新于 2026 年 12 月 16 日' : 'Updated December 16, 2026'}</time>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-soft dark:border-gray-800 dark:bg-gray-900">
          <iframe
            src={profile.resumePdf}
            className="h-[calc(100vh-120px)] w-full"
            title={lang === 'zh' ? '简历' : 'CV'}
          />
        </div>
      </div>
    </div>
  );
}
