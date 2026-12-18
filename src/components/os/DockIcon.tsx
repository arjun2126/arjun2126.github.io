// Original silhouettes on a shared 36-unit grid. The tile supplies the material and shadow.
const glyphs = {
  projects: (
    <>
      <path fill="#5286bb" d="M3 10q0-3 3-3h8l4 4h12q3 0 3 3v13H3Z" />
      <rect x="5" y="12" width="26" height="13" rx="2" />
      <path fill="#86bff3" d="M2 15h32l-1.6 13q-.2 2-3 2H6.6q-2.8 0-3-2Z" />
      <path d="M3 15.5h30" stroke="#cdeaff" />
    </>
  ),
  salesforce: (
    <>
      <path fill="#84c8ee" d="M10 29a8 8 0 0 1-1-16 10 10 0 0 1 19 2 7 7 0 0 1-1 14Z" />
      <path d="M10 26a6.5 6.5 0 0 1 1-13 8 8 0 0 1 15 2 5.5 5.5 0 0 1 0 11Z" />
    </>
  ),
  recruiter: (
    <>
      <rect x="3" y="7" width="30" height="22" rx="4" />
      <path fill="#73a8df" d="M3 11q0-4 4-4h22q4 0 4 4Z" />
      <circle cx="12" cy="17" r="3" fill="#395c82" />
      <path fill="#395c82" d="M6.5 25a5.5 4.5 0 0 1 11 0Z" />
      <path d="M21 17h7m-7 5h5" stroke="#7190b1" strokeWidth="2" />
    </>
  ),
  ai: (
    <>
      <path d="M15 4Q16 17 28 19 16 20 15 33 13 21 2 19 13 17 15 4" />
      <path fill="#95c9fa" d="M15 4v15H2Q13 17 15 4m0 29V19h13Q16 20 15 33M27 2q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7" />
    </>
  ),
  experience: (
    <>
      <rect x="12" y="6" width="12" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <rect x="3" y="10" width="30" height="20" rx="4" fill="#7896b6" />
      <path d="M3 14q0-4 4-4h22q4 0 4 4v4q-15 5-30 0Z" fill="#c5d6e8" />
      <rect x="15" y="17" width="6" height="6" rx="1.5" fill="#3f5771" />
    </>
  ),
  certifications: (
    <>
      <path fill="#85b2ec" d="m12 18-4 15 10-5 10 5-4-15Z" />
      <circle cx="18" cy="14" r="11" fill="#e2bb78" />
      <circle cx="18" cy="14" r="8.5" fill="none" stroke="#fff2ca" />
      <path d="m13.5 14 3 3 6-6" fill="none" stroke="#65471e" strokeWidth="2.5" />
    </>
  ),
  skills: (
    <>
      <path d="m2 24 16-8 16 8-16 8Z" fill="#6592c6" />
      <path d="m2 18 16-8 16 8-16 8Z" fill="#9fc5eb" stroke="#384e68" />
      <path d="m2 12 16-8 16 8-16 8Z" stroke="#384e68" />
    </>
  ),
  resume: (
    <>
      <path d="M10 3h12l7 7v20q0 3-3 3H10q-3 0-3-3V6q0-3 3-3" />
      <path fill="#9ab9d8" d="M22 3v7h7Z" />
      <path d="M12 11h5" stroke="#3876ae" strokeWidth="3" />
      <path d="M12 17h12m-12 5h12m-12 5h8" stroke="#617891" strokeWidth="2" />
    </>
  ),
  about: (
    <>
      <circle cx="18" cy="18" r="15" fill="#759dc9" />
      <circle cx="18" cy="14" r="6" />
      <path d="M7.5 27a14 14 0 0 0 21 0q-2-6-10.5-6T7.5 27" />
    </>
  ),
  content: (
    <>
      <path d="M5 31 9 20 25 4q2-2 4 0l3 3q2 2 0 4L16 27Z" />
      <path fill="#8dc2ef" d="m9 20 13-13 7 7-13 13Z" />
      <path d="m13 22 12-12" stroke="#4d79a2" strokeWidth="2" />
      <path fill="#7896b6" d="m5 31 2-6 4 4Z" />
    </>
  ),
};

export type DockApp = keyof typeof glyphs;

export function DockIcon({ app }: { app: DockApp }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[app]}
    </svg>
  );
}
