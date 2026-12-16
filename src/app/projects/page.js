'use client';

import { useEffect, useState } from 'react';
import { collaborationTopics, profile, projects } from '@/lib/profile';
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

function TagList({ tags }) {
  return <span className="flex flex-wrap gap-2">{tags.map((tag) => <span key={tag} className="tag px-2 py-0.5">{tag}</span>)}</span>;
}

function ProjectDossier({ project, lang, isOpen, onToggle }) {
  return (
    <article id={project.id} className={`group scroll-mt-20 overflow-hidden rounded-2xl border bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-300 dark:bg-gray-900/85 ${isOpen ? 'border-gray-300 shadow-lg dark:border-gray-700' : 'border-gray-200 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg dark:border-gray-800 dark:hover:border-gray-700'}`}>
      <button type="button" onClick={onToggle} className="focus-ring grid w-full gap-5 px-6 py-5 text-left md:grid-cols-[minmax(0,1fr)_180px] md:items-center" aria-expanded={isOpen} aria-controls={`${project.id}-details`}>
        <span>
          <span className="block text-sm font-semibold text-primary dark:text-blue-300">{text(project.eyebrow, lang)}</span>
          <span className="mt-2 block text-2xl font-semibold leading-tight text-gray-950 dark:text-white">{text(project.title, lang)}</span>
          <span className="mt-2 block text-sm text-gray-500 dark:text-gray-400">{text(project.lab, lang)}</span>
          <span className="mt-4 block"><TagList tags={text(project.tags, lang)} /></span>
        </span>
        <span className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-t border-gray-200 pt-4 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400 md:block md:border-t-0 md:pt-0 md:text-right">
          <span className="block font-medium">{text(project.period, lang)}</span>
          <span className="col-span-2 mt-1 block text-xs leading-5 text-gray-600 dark:text-gray-300 sm:col-span-1 sm:col-start-1">{text(project.status, lang)}</span>
          <span className="col-start-2 row-start-1 inline-flex items-center gap-2 font-semibold text-primary dark:text-blue-300 sm:row-span-2 md:mt-4">
            {isOpen ? (lang === 'zh' ? '收起详情' : 'Hide details') : (lang === 'zh' ? '查看详情' : 'Open details')}
            <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-primary text-sm transition-transform duration-300 dark:border-blue-300 ${isOpen ? 'rotate-90' : ''}`} aria-hidden="true">&gt;</span>
          </span>
        </span>
      </button>
      <div id={`${project.id}-details`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className={`border-t border-gray-200 px-6 py-6 transition-opacity duration-300 dark:border-gray-800 ${isOpen ? 'opacity-100' : 'opacity-0'}`} aria-hidden={!isOpen}>
            <div>
              <div>
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">{text(project.description, lang)}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="panel-accent p-4"><p className="text-xs font-semibold text-gray-600 dark:text-gray-300">{lang === 'zh' ? '研究问题' : 'Question'}</p><p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(project.question, lang)}</p></div>
                  <div className="panel p-4"><p className="text-xs font-semibold text-primary dark:text-blue-300">{lang === 'zh' ? '个人工作' : 'Contribution'}</p><p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{text(project.contribution, lang)}</p></div>
                </div>
              </div>
              {project.papers && (
                <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-800">
                  <h3 className="text-sm font-semibold text-gray-950 dark:text-white">
                    {lang === 'zh' ? '论文' : project.papers.length === 1 ? 'Paper' : 'Papers'} · {text(project.authorship, lang)}
                  </h3>
                  <ul className="mt-3 space-y-4">
                    {project.papers.map((paper) => (
                      <li key={paper.title}>
                        <p className="text-sm font-medium leading-6 text-gray-800 dark:text-gray-100" lang="en">
                          {paper.href ? (
                            <a className="focus-ring text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-current dark:text-blue-300 dark:decoration-blue-300/50" href={paper.href} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}>
                              {paper.title} <span aria-hidden="true">↗</span>
                            </a>
                          ) : paper.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">{text(paper.status, lang)}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1} className="button-secondary text-sm">
                      {text(link.label, lang)} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const lang = useLanguage();
  const t = translations[lang].projects;
  const [openProject, setOpenProject] = useState('');

  useEffect(() => {
    const readAnchor = () => {
      const id = window.location.hash.slice(1);
      if (projects.some((project) => project.id === id)) {
        setOpenProject(id);
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      }
    };
    readAnchor();
    window.addEventListener('hashchange', readAnchor);
    return () => window.removeEventListener('hashchange', readAnchor);
  }, []);

  function toggleProject(id) {
    const next = openProject === id ? '' : id;
    setOpenProject(next);
    const url = new URL(window.location.href);
    url.hash = next;
    window.history.replaceState(window.history.state, '', url);
  }
  return (
    <>
      <section className="bg-white pb-20 pt-24 dark:bg-gray-950"><div className="section-shell"><p className="eyebrow">{t.subtitle}</p><div className="mt-3 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end"><h1 className="text-4xl font-semibold leading-tight text-gray-950 dark:text-white sm:text-5xl">{t.title}</h1><p className="max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">{lang === 'zh' ? '我从眼底照片里的衰老信号开始做机器学习。现在我也研究智能体如何追溯论文中的证据，以及怎样用真实试验来检验临床模拟。' : 'I started working on machine learning with retinal photographs. I now also study how agents trace evidence across papers and how clinical simulations hold up against real trials.'}</p></div></div></section>

      <section className="soft-section border-y border-gray-200 py-20 dark:border-gray-800"><div className="section-shell"><div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <div><p className="eyebrow">{lang === 'zh' ? '研究项目' : 'Research Projects'}</p><h2 className="mt-3 text-3xl font-semibold leading-tight text-gray-950 dark:text-white">{lang === 'zh' ? '代表性研究与在研工作' : 'Selected research and ongoing work'}</h2><p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">{lang === 'zh' ? '展开项目可查看研究问题、我负责的部分、论文进展和公开材料。' : 'Open a project for the research question, my contribution, and any papers or code.'}</p></div>
        <div className="space-y-4">{projects.map((project) => (
          <ProjectDossier key={project.id} project={project} lang={lang} isOpen={openProject === project.id} onToggle={() => toggleProject(project.id)} />
        ))}</div>
      </div></div></section>

      <section className="border-t border-gray-200 bg-white py-20 dark:border-gray-800 dark:bg-gray-950"><div className="section-shell"><div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <div><p className="eyebrow">{lang === 'zh' ? '交流方向' : 'Conversation Topics'}</p><h2 className="mt-3 text-3xl font-semibold leading-tight text-gray-950 dark:text-white">{lang === 'zh' ? '适合继续交流的问题' : 'Topics for further conversation'}</h2></div>
        <div className="space-y-3">{collaborationTopics.map((topic) => <p key={text(topic, 'en')} className="rounded-r-lg border-l-2 border-gray-300 bg-gray-50/60 py-2 pl-4 pr-3 text-sm leading-6 text-gray-600 transition-colors hover:border-primary hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900/40 dark:text-gray-300 dark:hover:border-blue-300">{text(topic, lang)}</p>)}<a href={`mailto:${profile.email}`} className="button-primary mt-4">{profile.email} <span aria-hidden="true">→</span></a></div>
      </div></div></section>
    </>
  );
}
