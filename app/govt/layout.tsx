import type { Metadata } from 'next';
import '../prep/prep.css';
import './govt.css';

export const metadata: Metadata = {
  title: 'Govt Prep: syllabus tracker for UPSC, BPSC, SSC, Railway and Banks',
  description: 'Tick the topics you have finished and see how much of each exam is done.',
};

// The saved theme, set before the first paint: the title is in the HTML, and would flash dark in the light theme.
const THEME = `try{var t=localStorage.getItem('dsa-forge-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export default function GovtLayout({ children }: { children: React.ReactNode }) {
  return <><script dangerouslySetInnerHTML={{ __html: THEME }} />{children}</>;
}
