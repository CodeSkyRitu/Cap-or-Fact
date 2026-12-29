import type { Metadata } from 'next'; import './globals.css';
export const metadata:Metadata={title:'Cap or Fact — Truth, with context',description:'Verify what you see. Independent, evidence-led fact checks for Bangladesh.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
