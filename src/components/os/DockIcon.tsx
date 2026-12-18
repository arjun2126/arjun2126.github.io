const artwork = {
  projects: 'projects',
  salesforce: 'salesforce',
  recruiter: 'recruiter',
  ai: 'applications-science',
  experience: 'experience',
  certifications: 'certifications',
  skills: 'skills',
  resume: 'document-viewer',
  about: 'about',
  content: 'content',
  github: 'applications-development',
} as const;

export type DockApp = Exclude<keyof typeof artwork, 'github'>;

export function DockIcon({ app }: { app: keyof typeof artwork }) {
  return <img src={`/dock/${artwork[app]}.svg`} alt="" width={46} height={46} decoding="async" />;
}
