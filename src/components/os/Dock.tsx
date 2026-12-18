import { Github } from 'lucide-react';
import { DockIcon, type DockApp } from './DockIcon';
import type { AppRoute } from '../../lib/router';
import { isLocalEnvironment } from '../../lib/local';
import type { WindowState } from '../../lib/windows';
import { profile } from '../../content/profile';

interface DockItem {
  app: DockApp;
  label: string;
}

const items: DockItem[] = [
  { app: 'projects', label: 'Projects' },
  { app: 'salesforce', label: 'Salesforce Workspace' },
  { app: 'recruiter', label: 'Recruiter Mode' },
  { app: 'ai', label: 'AI Engineering' },
  { app: 'experience', label: 'Experience' },
  { app: 'certifications', label: 'Certifications' },
  { app: 'skills', label: 'Skills' },
  { app: 'resume', label: 'Résumé' },
  { app: 'about', label: 'About' },
  { app: 'content', label: 'Content Studio' },
];

export function Dock({
  windows,
  active,
  onOpen,
}: {
  windows: WindowState[];
  active?: WindowState;
  onOpen: (app: AppRoute) => void;
}) {
  const local = isLocalEnvironment();
  const visible = items.filter((item) => item.app !== 'content' || local);

  return (
    <nav className="os-dock" aria-label="Application dock">
      <div className="os-dock__inner">
        {visible.map((item) => {
          const win = windows.find((entry) => entry.id === item.app);
          const current = active?.id === item.app || (active?.kind === 'project' && item.app === 'projects');
          const minimized = !current && (win?.minimized ?? false);
          return (
            <button
              type="button"
              key={item.app}
              className={`os-dock__app${current ? ' is-current' : ''}${win || current ? ' is-open' : ''}${
                minimized ? ' is-minimized' : ''
              }`}
              onClick={() => onOpen(item.app)}
              aria-current={current ? 'page' : undefined}
              aria-description={current ? 'Active window' : win && !minimized ? 'Open window' : undefined}
              aria-label={`${item.label}${minimized ? ' (minimized)' : ''}`}
            >
              <span className="os-dock__icon">
                <DockIcon app={item.app} />
              </span>
              <span className="os-dock__tooltip" role="tooltip">
                {item.label}
              </span>
              <span className="os-dock__indicator" aria-hidden="true" />
            </button>
          );
        })}

        <span className="os-dock__divider" aria-hidden="true" />

        <a
          className="os-dock__app os-dock__app--external"
          href={profile.github}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Open Arjun Subramanya’s GitHub profile in a new tab"
        >
          <span className="os-dock__icon os-dock__icon--github">
            <Github size={27} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <span className="os-dock__tooltip" role="tooltip">
            GitHub ↗
          </span>
        </a>
      </div>
    </nav>
  );
}
