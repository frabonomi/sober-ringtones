import styles from './footer.module.css';

import Link from 'next/link';

import GithubStarButton from './githubStarButton';
import SharingButtons from './sharingButtons';
import SimpleAnalyticsCredit from './simpleAnalyticsCredit';
import Title from './title';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__sharing}>
        <p className={styles.footer__paragraph}>Help a friend, share this project</p>
        <SharingButtons></SharingButtons>

        <p className={styles.footer__starOnGitHub}>
          <GithubStarButton></GithubStarButton>
        </p>
      </div>

      <div className={styles.footer__info}>
        <Link href="/" className={styles.footer__logo}>
          <h3>
            <Title size="small" inheritColor></Title>
          </h3>
        </Link>
        <p className={styles.footer__license}>
          All ringtones were created by <a href="https://wize.io">Francesco Bonomi</a> and are
          distributed under the{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">
            Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)
          </a>{' '}
          license.
        </p>
        <div className={styles.footer__analytics}>
          <SimpleAnalyticsCredit />
        </div>
        <p className={styles.footer__crossPromo}>
          Also by me:{' '}
          <a href="https://mowji.app/?utm_source=sober-ringtones&utm_medium=footer">Mowji</a>, a
          keyboard-first emoji picker for Mac.
        </p>
      </div>
    </footer>
  );
}
