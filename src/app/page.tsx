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
        backgroundImage: 'url(https://i.postimg.cc/6pFSKcBn/gemini-aurora-thumbnail-4g-e74822ff0ca4259beb718.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="bg-background/80 backdrop-blur-sm">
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
    </div>
  );
}
