import { Button } from '@/components/ui/button';
import { Rocket, BookOpen, KeyRound } from 'lucide-react';

const ctaButtons = [
  { text: '🚀 Acessar o Método', href: '#' },
  { text: '📘 Conhecer o Conteúdo', href: '#' },
  { text: '🔥 Destravar Agora', href: '#' },
];

export default function CtaButtons() {
  return (
    <section className="w-full">
      <div className="flex flex-col items-center space-y-4">
        {ctaButtons.map((button, index) => (
          <Button
            key={index}
            asChild
            className="w-[90%] transform transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95 sm:w-full h-14 rounded-full text-base font-bold shadow-lg"
          >
            <a href={button.href}>
              {button.text}
            </a>
          </Button>
        ))}
      </div>
    </section>
  );
}
