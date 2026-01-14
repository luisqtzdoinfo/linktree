import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function FinalCta() {
  return (
    <section className="text-center">
      <p className="mb-6 text-lg text-muted-foreground">
        Pronto para destravar seu potencial e alcançar o primeiro milhão?
      </p>
      <Button asChild className="w-[90%] transform transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95 sm:w-full h-16 rounded-full text-lg font-bold shadow-xl animate-pulse">
        <a href="#">
          QUERO DESTRAVAR MEU MILHÃO
          <ArrowRight className="ml-2 h-5 w-5" />
        </a>
      </Button>
    </section>
  );
}
