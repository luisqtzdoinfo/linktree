import { CheckCircle2, Zap, MessagesSquare, BarChart } from 'lucide-react';

const benefits = [
  { text: 'Acesso vitalício ao conteúdo completo.', icon: <CheckCircle2 /> },
  { text: 'Estratégias práticas e de aplicação imediata.', icon: <Zap /> },
  { text: 'Comunidade exclusiva para networking e suporte.', icon: <MessagesSquare /> },
  { text: 'Planilhas e ferramentas para acelerar seus resultados.', icon: <BarChart /> },
];

export default function BenefitsList() {
  return (
    <section className="space-y-6">
      <h3 className="text-center font-headline text-2xl font-bold text-foreground">
        O que você vai receber:
      </h3>
      <ul className="space-y-4">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-start gap-4">
            <div className="mt-1 flex-shrink-0 text-primary">
              {benefit.icon}
            </div>
            <p className="text-base text-foreground/80">{benefit.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
