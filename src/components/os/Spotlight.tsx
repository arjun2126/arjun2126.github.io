import { ArrowUpRight, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { publicCertifications } from '../../content/certifications';
import { recruiter } from '../../content/expertise';
import { allSkills } from '../../content/profile';
import { projects } from '../../content/projects';
import { useNavigation } from '../../lib/navigation';

const entries = [
  { title: 'Recruiter Mode', href: '/recruiter/', kind: 'Profile', keywords: 'hiring' },
  { title: 'Résumé', href: '/resume/', kind: 'Profile', keywords: 'resume download pdf' },
  { title: 'Experience', href: '/experience/', kind: 'Profile',
    keywords: recruiter.experience.map(job => `${job.title} ${job.meta}`).join(' ') },
  { title: 'Skills', href: '/skills/', kind: 'Profile', keywords: allSkills.map(skill => skill.name).join(' ') },
  { title: 'Certifications', href: '/certifications/', kind: 'Profile', keywords: 'credentials' },
  { title: 'Contact', href: '/contact/', kind: 'Profile', keywords: 'linkedin github' },
  ...projects.map(project => ({
    title: project.name, href: `/projects/${project.slug}/`, kind: 'Project',
    keywords: `${project.category} ${project.tagline} ${project.stack.join(' ')}`,
  })),
  ...publicCertifications.map(cert => ({
    title: cert.name, href: '/certifications/', kind: 'Certification', keywords: cert.issuer,
  })),
];

export function Spotlight() {
  const { navigate } = useNavigation();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const term = query.trim().toLowerCase();
  const results = entries.filter(item =>
    `${item.title} ${item.kind} ${item.keywords}`.toLowerCase().includes(term),
  );

  function open() {
    if (document.querySelector('dialog[open], [aria-modal="true"]')) return;
    // The menu panel unmounts on blur. Give the dialog a stable return target.
    document.activeElement?.closest('.os-menu')?.querySelector<HTMLButtonElement>('button[aria-haspopup]')?.focus();
    setQuery('');
    setIndex(0);
    dialog.current?.showModal();
    input.current?.focus();
    dialog.current?.querySelector('[role="listbox"]')?.scrollTo(0, 0);
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  function choose(href: string) {
    dialog.current?.close();
    navigate(href);
  }

  return (
    <>
      <button className="spotlight-trigger" aria-keyshortcuts="Meta+k Control+k" onClick={open}>
        <Search size={16} strokeWidth={1.8} aria-hidden="true" /> Search
        <kbd>{/Mac/.test(navigator.platform) ? '⌘K' : 'Ctrl K'}</kbd>
      </button>
      <dialog className="spotlight" ref={dialog} aria-label="Portfolio search"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="spotlight-field">
          <Search size={22} />
          <input ref={input} role="combobox" aria-label="Search portfolio" placeholder="Projects, skills, certifications…"
            aria-controls="matches" aria-expanded="true" aria-autocomplete="list"
            aria-activedescendant={results.length ? `match-${index}` : undefined}
            value={query} onChange={event => {
              setQuery(event.target.value);
              setIndex(0);
              dialog.current?.querySelector('[role="listbox"]')?.scrollTo(0, 0);
            }}
            onKeyDown={event => {
              if (!results.length || event.nativeEvent.isComposing) return;
              if (event.key === 'Enter') choose(results[index].href);
              if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
              event.preventDefault();
              const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
              setIndex(next);
              document.getElementById(`match-${next}`)?.scrollIntoView({ block: 'nearest' });
            }} />
          <button aria-label="Close search" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        <div id="matches" role="listbox" aria-label="Search results">
          {results.map((item, i) => (
            <div key={item.title} id={`match-${i}`} role="option" aria-selected={i === index}
              onClick={() => choose(item.href)}>
              {item.title}<small>{item.kind}</small><ArrowUpRight size={14} />
            </div>
          ))}
        </div>
        {!results.length && <p role="status">No matches. Try a project name or a skill like Apex.</p>}
      </dialog>
    </>
  );
}
