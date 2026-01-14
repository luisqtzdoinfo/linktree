import AuthorityBlock from '@/components/AuthorityBlock';
import BenefitsList from '@/components/BenefitsList';
import CtaButtons from '@/components/CtaButtons';
import FinalCta from '@/components/FinalCta';
import Header from '@/components/Header';
import SocialProof from '@/components/SocialProof';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="bg-background font-body text-foreground">
      <Header />
      <main className="flex min-h-screen flex-col items-center pt-24 sm:pt-28">
        <div className="w-full max-w-md space-y-10 px-4 pb-16">
          <AuthorityBlock />
          <CtaButtons />
          <Separator className="my-6 bg-border/50" />
          <SocialProof />
          <Separator className="my-6 bg-border/50" />
          <BenefitsList />
          <Separator className="my-6 bg-border/50" />
          <FinalCta />
        </div>
      </main>
    </div>
  );
}
