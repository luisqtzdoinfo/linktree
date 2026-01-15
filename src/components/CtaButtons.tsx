import { Button } from '@/components/ui/button';

const ctaButtons = [
  { text: '🚀 COMEÇAR AGORA MINHA VIRADA FINANCEIRA', href: '#' },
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
            className={`w-[90%] transform transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95 sm:w-full h-14 rounded-lg text-base font-bold shadow-[0_4px_15px_rgba(255,215,0,0.2)] hover:shadow-[0_6px_20px_rgba(255,215,0,0.3)] ${index === 0 ? 'animate-pulse' : ''}`}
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
