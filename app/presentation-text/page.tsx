import PresentationTextReader from '@/components/PresentationTextReader';
import {loadPresentationScripts} from '@/lib/content-loader';

export default function PresentationTextPage() {
  const {en, uk, presentationPdf} = loadPresentationScripts();

  return (
    <PresentationTextReader
      scripts={{en, uk}}
      presentationPdf={presentationPdf}
    />
  );
}
