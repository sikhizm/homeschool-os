import Image from 'next/image';
import Link from 'next/link';
import { nurseryCollections, nurseryLibraryHref, nurseryPdfUrl } from '@/lib/library/nursery';
import styles from './nursery-collection.module.css';

export default function NurseryCollection() {
  return (
    <div className={styles.collection}>
      {nurseryCollections.map(group => (
        <section key={group.id} aria-labelledby={`nursery-${group.id}`}>
          <h2 id={`nursery-${group.id}`}>{group.title}</h2>
          <ul className={styles.grid}>
            {group.resources.map(resource => (
              <li key={resource.id} className={`card ${styles.card}`}>
                <Image
                  src={`/nursery/${resource.id}.webp`}
                  alt=""
                  width={480}
                  height={240}
                  unoptimized
                  className={styles.cover}
                />
                <div className={styles.details}>
                  <h3>
                    <Link href={`${nurseryLibraryHref}/read/${resource.id}`}>{resource.title}</Link>
                  </h3>
                  <p className="muted">{resource.description}</p>
                  <div className={styles.actions}>
                    <small className="muted">{resource.pages} pages · A4</small>
                    <a className="btn-secondary" href={nurseryPdfUrl(resource.id)} download
                      aria-label={`Download ${resource.title} as PDF`}>
                      Download PDF
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
