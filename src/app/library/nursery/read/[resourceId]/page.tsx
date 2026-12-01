import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import PdfJsReader from '@/app/ncert-books/read/[chapterId]/pdfjs-reader';
import { auth } from '@/lib/auth/server';
import { nurseryCollections, nurseryLibraryHref, nurseryPdfUrl } from '@/lib/library/nursery';

export const dynamic = 'force-dynamic';

export default async function NurseryReaderPage({ params }: { params: Promise<{ resourceId: string }> }) {
  const { data: session } = await auth.getSession();
  if (!session?.user) redirect('/auth/sign-in');
  const { resourceId } = await params;
  const resource = nurseryCollections.flatMap(group => group.resources).find(item => item.id === resourceId);
  if (!resource) notFound();

  const source = nurseryPdfUrl(resource.id);
  return (
    <main className="family-dashboard studio-stack">
      <nav className="global-crumbs" aria-label="Breadcrumb">
        <Link href={nurseryLibraryHref}>Nursery library</Link><span aria-hidden="true">/</span><strong>Reader</strong>
      </nav>
      <header className="studio-page-head">
        <div><h1>{resource.title}</h1><p className="muted">{resource.pages} pages · A4</p></div>
        <div className="hero-actions">
          <a href={source} target="_blank" rel="noopener noreferrer" className="btn-secondary">Open PDF to print</a>
          <a href={source} download className="btn-secondary">Download PDF</a>
        </div>
      </header>
      <PdfJsReader key={resource.id} src={source} title={resource.title} />
    </main>
  );
}
