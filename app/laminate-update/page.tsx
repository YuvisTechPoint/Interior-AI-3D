import dynamic from 'next/dynamic';

// Use dynamic import with SSR disabled to avoid hydration issues with client components
const LaminateUpdate = dynamic(() => import('../laminate-update'), { ssr: false });

export default function LaminateUpdatePage() {
  return <LaminateUpdate />;
}

export const metadata = {
  title: 'Laminate Materials Update 2024 | Interior AI 3D',
  description: 'The latest information on available laminates for interior design applications, including new designs, suppliers, and application recommendations.',
}; 