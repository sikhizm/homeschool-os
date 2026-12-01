import Link from 'next/link';
import { redirect } from 'next/navigation';
import NurseryCollection from '@/components/nursery-collection';
import { auth } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

export default async function NurseryLibraryPage() {
  const { data: session } = await auth.getSession();
  if (!session?.user) redirect('/auth/sign-in');

  return (
    <main className="family-dashboard studio-stack">
      <nav className="global-crumbs" aria-label="Breadcrumb">
        <Link href="/library">Curriculum Library</Link><span aria-hidden="true">/</span><strong>Nursery</strong>
      </nav>
      <header className="studio-page-head">
        <div>
          <h1>Nursery library</h1>
          <p className="muted">Print a tracing sheet or pick a picture story or rhyme to read together.</p>
        </div>
      </header>
      <NurseryCollection />
    </main>
  );
}
