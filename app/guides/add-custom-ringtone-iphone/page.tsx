import styles from '../guides.module.css';

import { Metadata } from 'next';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

import downloadPromptImage from '../../../public/guides/ios/download-prompt.png';
import downloadsButtonImage from '../../../public/guides/ios/downloads-button.png';
import downloadsListImage from '../../../public/guides/ios/downloads-list.png';
import downloadsMenuImage from '../../../public/guides/ios/downloads-menu.png';
import previewShareImage from '../../../public/guides/ios/preview-share.png';
import ringtoneSettingsImage from '../../../public/guides/ios/ringtone-settings.png';
import shareViewMoreImage from '../../../public/guides/ios/share-view-more.png';
import soundsHapticsImage from '../../../public/guides/ios/sounds-haptics.png';
import textToneImage from '../../../public/guides/ios/text-tone.png';
import useAsRingtoneImage from '../../../public/guides/ios/use-as-ringtone.png';
import LastVerified from '../lastVerified';

export const metadata: Metadata = {
  title: 'How to set a custom ringtone on iPhone - A step-by-step guide',
  description:
    'Learn how to add a custom ringtone for your calls or notifications from an audio file on your iPhone, no GarageBand needed',
  openGraph: {
    title: 'How to set a custom ringtone on iPhone - A step-by-step guide',
    description:
      'Learn how to add a custom ringtone for your calls or notifications from an audio file on your iPhone, no GarageBand needed',
    url: 'https://sober-ringtones.wize.io/guides/add-custom-ringtone-iphone',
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

export default async function AddCustomRingtoneIphonePage() {
  return (
    <>
      <h1 className={styles.guides__title}>How to add a custom ringtone on iOS</h1>
      <p className={styles.guides__subtitle}>
        Learn how to set a custom ringtone for your calls or notifications from an audio file on
        your iPhone
      </p>
      <LastVerified date="2026-12-03" />

      <main className={styles.guides__main}>
        <p>
          Since iOS 26 you can turn any short audio file (under 30 seconds) into a ringtone right
          from the share sheet. No GarageBand, no computer.
        </p>

        <ol className={styles.guides__steps}>
          <li>
            Open <Link href={'/'}>Sober Ringtones</Link> in Safari and tap the download button next
            to the sound you want. When Safari asks, tap <b>Download</b>.
            <Screenshot src={downloadPromptImage} alt="Safari asking to download 101-call.mp3" />
          </li>
          <li>
            Tap the page menu button on the left of the address bar. It shows a blue arrow while a
            download is in progress or ready.
            <Screenshot
              src={downloadsButtonImage}
              alt="page menu button with the download indicator in the Safari address bar"
            />
          </li>
          <li>
            Tap <b>Downloads</b>.
            <Screenshot src={downloadsMenuImage} alt="Downloads option in the Safari page menu" />
          </li>
          <li>
            Tap the file you just downloaded to open it.
            <Screenshot src={downloadsListImage} alt="101-call.mp3 in the Safari downloads list" />
          </li>
          <li>
            Tap the <b>Share</b> button in the bottom-right corner.
            <Screenshot src={previewShareImage} alt="Share button in the audio file preview" />
          </li>
          <li>
            Tap <b>View More</b> to see all the actions.
            <Screenshot src={shareViewMoreImage} alt="View More button in the share sheet" />
          </li>
          <li>
            Tap <b>Use as Ringtone</b>.
            <Screenshot src={useAsRingtoneImage} alt="Use as Ringtone action in the share sheet" />
          </li>
          <li>
            The sound is added to your ringtones. Go to{' '}
            <b>Settings › Sounds &amp; Haptics › Ringtone</b> and make sure it&apos;s selected at
            the top of the list.
            <Screenshot
              src={ringtoneSettingsImage}
              alt="101-call selected in the Ringtone settings"
            />
          </li>
          <li>
            Want to set the notification sound as well? Add it with steps 1–7, then go to{' '}
            <b>Settings › Sounds &amp; Haptics</b> and tap <b>Text Tone</b> (or any other alert you
            want to change).
            <Screenshot src={soundsHapticsImage} alt="Text Tone option in Sounds & Haptics" />
          </li>
          <li>
            Scroll down to the <b>Ringtones</b> section and pick your sound.
            <Screenshot
              src={textToneImage}
              alt="101-notification selected under Ringtones in the Text Tone settings"
            />
          </li>
          <li className={styles.guides__stepDone}>
            Done! Go back to <Link href={'/'}>Sober Ringtones</Link>.
          </li>
        </ol>
      </main>
    </>
  );
}
