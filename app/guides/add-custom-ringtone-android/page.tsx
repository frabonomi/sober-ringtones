import styles from '../guides.module.css';

import { Metadata } from 'next';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

import mySoundsAddImage from '../../../public/guides/android/my-sounds-add.png';
import mySoundsSelectImage from '../../../public/guides/android/my-sounds-select.png';
import ringtoneMySoundsImage from '../../../public/guides/android/ringtone-my-sounds.png';
import settingsImage from '../../../public/guides/android/settings.png';
import soundAndVibrationImage from '../../../public/guides/android/sound-vibration.png';
import LastVerified from '../lastVerified';

export const metadata: Metadata = {
  title: 'How to set a custom ringtone on Android - A step-by-step guide',
  description:
    'Learn how to add a custom ringtone for your calls or notifications from an audio file on your Android phone',
  openGraph: {
    title: 'How to set a custom ringtone on Android - A step-by-step guide',
    description:
      'Learn how to add a custom ringtone for your calls or notifications from an audio file on your Android phone',
    url: 'https://sober-ringtones.wize.io/guides/add-custom-ringtone-android',
    locale: 'en_US',
    type: 'website',
  },
};

function Screenshot({ src, alt }: { src: StaticImageData; alt: string }) {
  return (
    <div className={styles.guides__imageContainer}>
      <Image src={src} alt={alt} style={{ width: '60%', height: 'auto' }} />
    </div>
  );
}

export default async function AddCustomRingtoneAndroidPage() {
  return (
    <>
      <h1 className={styles.guides__title}>How to set a custom ringtone on Android</h1>
      <p className={styles.guides__subtitle}>
        Learn how to add a custom ringtone for your calls or notifications from an audio file on
        your Android phone
      </p>
      <LastVerified date="2026-12-03" />

      <main className={styles.guides__main}>
        <p>
          These steps are for Google Pixel and phones running stock Android. Other brands, like
          Samsung, use similar menus with slightly different names.
        </p>

        <ol className={styles.guides__steps}>
          <li>
            Download the file you want to use as a ringtone. Check out{' '}
            <Link href={'/'}>Sober Ringtones</Link> if you&apos;re looking for a minimal and humble
            ringtone for your calls and notifications.
          </li>
          <li>
            Open <b>Settings</b> and tap <b>Sound and vibration</b>.
            <Screenshot src={settingsImage} alt="Sound and vibration in the Settings app" />
          </li>
          <li>
            Scroll down to <b>Sound and vibration patterns</b> and tap <b>Ringtone</b>.
            <Screenshot
              src={soundAndVibrationImage}
              alt="Ringtone option under Sound and vibration patterns"
            />
          </li>
          <li>
            Under <b>Sound collections</b>, tap <b>My Sounds</b>.
            <Screenshot src={ringtoneMySoundsImage} alt="My Sounds in the Sound collections" />
          </li>
          <li>
            Tap the <b>+</b> button and choose the audio file you downloaded.
            <Screenshot src={mySoundsAddImage} alt="plus button to add a sound in My Sounds" />
          </li>
          <li>
            Select your newly added sound, then tap <b>Save</b> at the top.
            <Screenshot src={mySoundsSelectImage} alt="101 - Call selected in My Sounds" />
          </li>
          <li>
            Want to set the notification sound as well? Go back to <b>Sound and vibration</b>, tap{' '}
            <b>Notification</b> and repeat steps 4–6 with the notification file.
          </li>
          <li className={styles.guides__stepDone}>
            Done! Go back to <Link href={'/'}>Sober Ringtones</Link>.
          </li>
        </ol>
      </main>
    </>
  );
}
