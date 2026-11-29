import React, { useState } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { PROJECTS } from '../../data/clubData';
import { Link } from 'react-router-dom';
import { KineticMarqueeRibbon, ImageShutterCurtain } from '../../components/animations';

export const ProjectsPage: React.FC = () => {
  type FilterCategory = 'ALL' | 'WEB APPS' | 'OPEN SOURCE' | 'GAMES' | 'AUTOMATION';
  const [filter, setFilter] = useState<FilterCategory>('ALL');

  const filteredProjects = PROJECTS.filter((proj) => {
    if (filter === 'ALL') return true;
    if (filter === 'WEB APPS') return proj.tags.some((t) => /web|workspace|community/i.test(t));
    if (filter === 'OPEN SOURCE') return proj.tags.some((t) => /open source/i.test(t)) || Boolean(proj.repoUrl);
    if (filter === 'GAMES') return proj.tags.some((t) => /game|puzzle/i.test(t));
    if (filter === 'AUTOMATION') return proj.tags.some((t) => /automation|attendance|scheduling|management/i.test(t));
    return true;
  });

  return (
    <div className="w-full">
      <PageHeader
        tag="02 • SHIPPED WEB &amp; SOFTWARE BUILDS • FYI CLUB VIT BHOPAL"
        badge="OPEN SOURCE BY DEFAULT"
        title="WHAT WE HAVE BUILT"
        subtitle="Multiplayer puzzle games, collaborative workspaces, smart event scheduling, campus attendance automation, and our official club platform — built and shipped by students at FYI Club, VIT Bhopal University."
      />

      <KineticMarqueeRibbon
        items={['OPEN SOURCE', 'MULTIPLAYER GAMES', 'COLLABORATIVE WORKSPACES', 'EVENT SCHEDULING', 'CAMPUS AUTOMATION', 'LIVE DEPLOYMENTS']}
        angle={1}
        bg="bg-brand-orange"
        textColor="text-white"
      />

      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-16">
        {/* Notice of Dummy / Preview Content */}
        <div className="mb-8 p-4 bg-brand-yellow/30 border-2 border-primary rounded-xl brutal-shadow-sm flex items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse" />
            <span className="font-black uppercase text-primary">
              [Showcase Your Build]
            </span>
            <span className="text-brand-muted hidden sm:inline">
              — Official Cohort 2026 builds are actively shipping.
            </span>
          </div>
          <Link to="/join" className="font-black text-brand-orange hover:underline uppercase shrink-0">
            SUBMIT A BUILD ↗
          </Link>
        </div>

        {/* Dynamic Category Filter Navigation */}
        <div className="flex items-center gap-2 mb-8 pb-3 border-b-2 border-primary overflow-x-auto no-scrollbar flex-nowrap sm:flex-wrap">
          {(['ALL', 'WEB APPS', 'OPEN SOURCE', 'GAMES', 'AUTOMATION'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`font-mono text-xs font-black uppercase px-4 py-2 border-2 border-primary transition-all shrink-0 ${
                filter === tab
                  ? 'bg-brand-orange text-white brutal-shadow-sm -translate-y-0.5'
                  : 'bg-white text-primary hover:bg-brand-yellow'
              }`}
            >
              {tab === 'ALL' ? 'ALL ARTIFACTS' : tab}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="flex flex-col gap-8 sm:gap-12">
          {filteredProjects.map((proj) => {
            const exploreUrl = proj.demoUrl || proj.repoUrl;
            return (
            <article
              key={proj.id}
              data-tilt
              data-tilt-max="5"
              data-cursor="card"
              data-cursor-text={exploreUrl ? 'EXPLORE ↗' : 'PROJECT'}
              onClick={(event) => {
                const clickedControl = (event.target as HTMLElement).closest('a, button, input, select, textarea, [role="button"]');
                if (clickedControl || !exploreUrl) return;
                window.open(exploreUrl, '_blank', 'noopener,noreferrer');
              }}
              className={`bg-white border-2 border-primary brutal-shadow sm:brutal-shadow-lg p-4 sm:p-8 md:p-10 hover:-translate-y-1 transition-all duration-300 relative group ${
                exploreUrl ? 'cursor-pointer' : ''
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                <div className="lg:col-span-6 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="bg-brand-yellow text-primary border border-primary font-mono text-[10px] font-black px-2 py-0.5 uppercase rounded-sm">
                      FYI
                    </span>
                    {proj.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`${
                          tIdx === 0
                            ? 'bg-primary text-white'
                            : tIdx === 1
                            ? 'bg-brand-cyan text-primary border border-primary'
                            : 'bg-surface text-primary border border-primary'
                        } font-mono text-xs font-bold px-2.5 py-1 uppercase rounded-sm`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono text-xs text-brand-orange font-bold uppercase tracking-wider mb-1">
                    // CASE STUDY {proj.number}
                  </span>
                  <h2 className="font-headline text-2xl sm:text-4xl font-black uppercase tracking-tight mb-3 text-primary group-hover:text-brand-orange transition-colors">
                    {proj.title}
                  </h2>
                  <p className="font-body text-sm sm:text-base text-primary mb-6 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-2 py-2 sm:py-3 px-2 sm:px-4 bg-[#F6F3EB] border-2 border-primary brutal-shadow-sm mb-6 overflow-hidden">
                    {proj.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="min-w-0">
                        <span className="font-mono text-[9px] sm:text-[10px] text-brand-muted uppercase block font-bold truncate">
                          {spec.label}
                        </span>
                        <span
                          title={spec.value}
                          className={`font-headline text-xs sm:text-lg lg:text-xl font-black block truncate ${
                            spec.highlight ? 'text-brand-orange' : 'text-primary'
                          }`}
                        >
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="magnetic-btn btn-elastic inline-flex items-center justify-center gap-2 bg-primary text-white hover:bg-brand-orange font-mono text-xs font-black px-5 py-2.5 rounded border-2 border-primary brutal-shadow uppercase tracking-wider text-center"
                      >
                        <span>GITHUB REPO</span>
                        <span className="material-symbols-outlined text-sm">terminal</span>
                      </a>
                    )}
                    {proj.demoUrl && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="magnetic-btn btn-elastic inline-flex items-center justify-center gap-2 bg-brand-cyan text-primary hover:bg-brand-yellow font-mono text-xs font-black px-5 py-2.5 rounded border-2 border-primary brutal-shadow uppercase tracking-wider text-center"
                      >
                        <span>VISIT WEBSITE ↗</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <ImageShutterCurtain
                    src={proj.image}
                    alt={proj.title}
                    aspectRatio="aspect-[16/10]"
                    shutterColor="bg-brand-orange"
                    className="rounded brutal-shadow"
                  />
                  <div className="relative -mt-8 mr-2 text-right">
                    <span className="inline-block bg-brand-yellow border-2 border-primary font-mono text-xs font-bold px-2 py-0.5 text-primary">
                      {proj.version}
                    </span>
                  </div>
                </div>
              </div>
            </article>
            );
          })}
        </div>

        {/* Propose a build banner */}
        <div className="mt-16 bg-[#EBE7DC] border-2 border-primary brutal-shadow p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-brand-orange font-bold uppercase tracking-widest block mb-1">
              // HAVE AN AMBITIOUS CONCEPT?
            </span>
            <h3 className="font-headline text-2xl sm:text-3xl font-black uppercase text-primary">
              BRING YOUR PROTOTYPE TO FYI GUILD
            </h3>
            <p className="font-body text-sm text-primary mt-1">
              We provide dev boards, pair you with student engineers, and help ship working builds.
            </p>
          </div>
          <Link
            to="/join"
            className="shrink-0 bg-brand-orange text-white hover:bg-brand-yellow hover:text-primary font-mono text-xs font-black uppercase tracking-wider px-6 py-3.5 border-2 border-primary brutal-shadow transition-all"
          >
            PITCH A PROJECT ↗
          </Link>
        </div>
      </section>
    </div>
  );
};
