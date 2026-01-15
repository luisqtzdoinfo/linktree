import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    quote: "Finalmente achei a mina de ouro do digital que ninguém me contava, fiz minha primeira venda em 7 dias.",
    name: "Juliana S.",
    avatar: "JS",
    image: PlaceHolderImages.find(img => img.id === 'testimonial-1')?.imageUrl || ''
  },
  {
    quote: "Didática incrível e suporte sensacional. Recomendo de olhos fechados.",
    name: "Marcos P.",
    avatar: "MP",
    image: PlaceHolderImages.find(img => img.id === 'testimonial-2')?.imageUrl || ''
  },
];

export default function SocialProof() {
  return (
    <section className="space-y-8 text-center">
      <div className="space-y-4">
        <h3 className="font-headline text-3xl font-bold text-foreground">
          Resultados que Falam por Si
        </h3>
        <div className="flex justify-center gap-12 text-foreground">
            <div className="flex flex-col items-center">
                <Users className="h-8 w-8 text-primary"/>
                <p className="text-3xl font-bold text-primary drop-shadow-[0_1px_5px_rgba(255,215,0,0.5)]">+5,000</p>
                <p className="text-sm text-muted-foreground">Alunos Satisfeitos</p>
            </div>
            <div className="flex flex-col items-center">
                <Star className="h-8 w-8 text-primary"/>
                <p className="text-3xl font-bold text-primary drop-shadow-[0_1px_5px_rgba(255,215,0,0.5)]">4.9/5</p>
                <p className="text-sm text-muted-foreground">Avaliação Média</p>
            </div>
        </div>
      </div>
      
      <div className="space-y-4">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="bg-card/50 shadow-lg text-left border-border/30">
            <CardContent className="pt-6">
              <p className="italic text-card-foreground/90">"{testimonial.quote}"</p>
            </CardContent>
            <CardFooter className="flex items-center gap-3">
              <Avatar className="h-8 w-8 border-2 border-primary/50">
                <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait" />
                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
              </Avatar>
              <span className="font-semibold text-sm text-foreground">{testimonial.name}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
