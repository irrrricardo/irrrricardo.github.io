'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { beyondWork, education, industryExperience, profile, researchDirections, researchExperience, teachingAndService } from '@/lib/profile';
import { translations } from '@/lib/translations';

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

function text(value, lang) {
  return typeof value === 'string' ? value : value[lang] || value.en;
}

export default function AboutPage() {
  const lang = useLanguage();
  const t = translations[lang].about;

  return (
    <>
      <section className="bg-white pb-20 pt-24 dark:bg-gray-950">
        <div className="section-shell grid gap-10 lg:grid-cols-[320px_1fr] lg:items-center">
          <div className="relative mx-auto h-[370px] w-full max-w-[280px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-soft dark:border-gray-800 dark:bg-gray-900 lg:mx-0">
            <Image src="/images/ricardo-portrait-illustration.jpg" alt={`Illustrated portrait of ${profile.name}`} fill className="object-cover transition duration-700 ease-out hover:scale-[1.025]" sizes="280px" priority />
          </div>
          <div>
            <p className="eyebrow">{t.subtitle}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-gray-950 dark:text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">{text(profile.intro, lang)}</p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-gray-200 bg-paper px-3.5 py-2 text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">{text(profile.affiliation, lang)}</span>
              <span className="rounded-full border border-gray-200 bg-paper px-3.5 py-2 text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">{text(profile.location, lang)}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="soft-section border-y border-gray-200 py-20 dark:border-gray-800">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">{lang === 'zh' ? '教育背景' : 'Education'}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-gray-950 dark:text-white">{lang === 'zh' ? '基础医学与经济学' : 'Basic medicine and economics'}</h2>
              <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">
                {lang === 'zh'
                  ? '我在北京大学医学部主修基础医学，预计 2027 年 7 月毕业。同时在国家发展研究院修读经济学双学位。'
                  : 'I expect to graduate in July 2027 with a Bachelor of Medicine in Basic Medical Sciences. I’m also pursuing a second degree in Economics at the National School of Development.'}
              </p>
            </div>
            <div className="space-y-4">
              {education.map((item) => (
                <article key={`${item.period}-${text(item.title, 'en')}`} className="panel p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{text(item.title, lang)}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(item.place, lang)}</p>
                    </div>
                    <p className="text-sm font-semibold text-primary dark:text-blue-300">{item.period}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-gray-950">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">{lang === 'zh' ? '科研经历' : 'Research experience'}</p>
            <h2 className="section-title">{lang === 'zh' ? '北京大学与美国东北大学' : 'Peking University and Northeastern University'}</h2>
            <Link className="text-link mt-5 dark:text-blue-300" href="/projects/">{lang === 'zh' ? '研究项目与论文' : 'Projects and papers'} →</Link>
          </div>
          <div className="space-y-6">
            {researchExperience.map((item) => (
              <article key={item.place.en} className="border-l border-gray-300 pl-5 dark:border-gray-700">
                <p className="text-sm font-medium text-primary dark:text-blue-300">{text(item.period, lang)}</p>
                <h3 className="mt-1 text-lg font-semibold text-gray-950 dark:text-white">{text(item.place, lang)}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(item.summary, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="soft-section border-y border-gray-200 py-20 dark:border-gray-800">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">{lang === 'zh' ? '实习与见习' : 'Internships and clinical training'}</p>
              <h2 className="section-title">{lang === 'zh' ? '投资、初创公司与临床见习' : 'Venture capital, a startup, and clinical rotations'}</h2>
            </div>
            <div className="space-y-4">
              {industryExperience.map((item) => (
                <article key={item.place.en} className="panel-accent p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{text(item.role, lang)}</h3>
                      <p className="mt-2 text-sm font-medium text-primary dark:text-blue-300">{text(item.place, lang)}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-gray-500 dark:text-gray-400">{text(item.period, lang)}</p>
                  </div>
                  <p className="mt-5 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(item.summary, lang)}</p>
                  {item.detail && <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(item.detail, lang)}</p>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-gray-950">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">{lang === 'zh' ? '长期研究兴趣' : 'Long-term Research Interests'}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-gray-950 dark:text-white">{lang === 'zh' ? '分子设计与科研智能体' : 'Molecular design and scientific agents'}</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {researchDirections.map((direction) => (
                <article key={text(direction.title, 'en')} className="panel min-h-[220px] p-6">
                  <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{text(direction.title, lang)}</h3>
                  <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(direction.description, lang)}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white py-20 dark:border-gray-800 dark:bg-gray-950">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">{lang === 'zh' ? '荣誉与服务' : 'Honors and service'}</p>
            <h2 className="section-title">{lang === 'zh' ? '教学、公益与社会实践' : 'Teaching, mentoring, and fieldwork'}</h2>
          </div>
          <div className="space-y-6">
            {teachingAndService.map((item) => (
              <article key={item.title.en} className="border-l border-gray-300 pl-5 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-950 dark:text-white">
                  {item.href ? <Link className="hover:underline" href={item.href}>{text(item.title, lang)} →</Link> : text(item.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(item.body, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="soft-section border-t border-gray-200 py-20 dark:border-gray-800">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">{lang === 'zh' ? '研究与工作之外' : 'Beyond research and work'}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-gray-950 dark:text-white">
                {lang === 'zh' ? '不同节奏里的生活' : 'A life with different tempos'}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 dark:text-gray-300">
                {lang === 'zh'
                  ? '我喜欢让生活保持一些不同的节奏：有时去运动和户外，有时听音乐、弹琴或唱歌，也会读书、写一点不太成熟的东西，做饭，或者和朋友慢慢喝一杯。'
                  : 'I like keeping several tempos in life: sport and the outdoors; listening, playing, and singing; books and not-yet-very-good drafts; cooking; and an occasional drink shared slowly with friends.'}
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
              {beyondWork.map((interest) => (
                <article key={interest.number} className="border-t border-gray-300 pt-4 dark:border-gray-700">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold tracking-[0.14em] text-secondary">{interest.number}</span>
                    <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{text(interest.title, lang)}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(interest.description, lang)}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
