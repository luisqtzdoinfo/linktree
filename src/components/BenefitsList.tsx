import { CheckCircle2, Zap, MessagesSquare, BarChart } from 'lucide-react';

const benefits = [
  { text: 'Acesso vitalício ao conteúdo completo.', icon: <CheckCircle2 className="h-6 w-6" /> },
  { text: 'Estratégias práticas e de aplicação imediata.', icon: <Zap className="h-6 w-6" /> },
  { text: 'Comunidade exclusiva para networking e suporte.', icon: <MessagesSquare className="h-6 w-6" /> },
  { text: 'Planilhas e ferramentas para acelerar seus resultados.', icon: <BarChart className="h-6 w-6" /> },
];

export default function BenefitsList() {
  return (
    <section className="space-y-6">
      <h3 className="text-center font-headline text-3xl font-bold text-foreground">
        O que você vai receber:
      </h3>
      <ul className="space-y-5">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-center gap-4">
            <div className="flex-shrink-0 text-primary drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]">
              {benefit.icon}
            </div>
            <p className="text-base text-foreground/80">{benefit.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
