import AuthorityBlock from '@/components/AuthorityBlock';
import BenefitsList from '@/components/BenefitsList';
import CtaButtons from '@/components/CtaButtons';
import FinalCta from '@/components/FinalCta';
import Header from '@/components/Header';
import SocialProof from '@/components/SocialProof';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div
      className="bg-background font-body text-foreground"
      style={{
        backgroundImage:
          'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.9) 100%), url(https://i.postimg.cc/cJQDSNDQ/Whats-App-Image-2026-01-14-at-02-07-51.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      <Header />
      <main className="flex min-h-screen flex-col items-center pt-28 sm:pt-32">
        <div className="w-full max-w-md space-y-12 px-4 pb-20">
          <AuthorityBlock />
          <CtaButtons />
          <Separator className="my-6 bg-border/20" />
          <SocialProof />
          <Separator className="my-6 bg-border/20" />
          <BenefitsList />
          <Separator className="my-6 bg-border/20" />
          <FinalCta />
        </div>
      </main>
    </div>
  );
}
