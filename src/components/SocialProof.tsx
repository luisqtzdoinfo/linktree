import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Users } from 'lucide-react';

const testimonials = [
  {
    quote: "Finalmente um método que funciona! Bati minha meta em 6 meses.",
    name: "Juliana S.",
    avatar: "JS",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjgzMzU2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    quote: "Didática incrível e suporte sensacional. Recomendo de olhos fechados.",
    name: "Marcos P.",
    avatar: "MP",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjgzMzU2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
];

export default function SocialProof() {
  return (
    <section className="space-y-8 text-center">
      <div className="space-y-4">
        <h3 className="font-headline text-2xl font-bold text-foreground">
          Resultados que Falam por Si
        </h3>
        <div className="flex justify-center gap-8 text-foreground">
            <div className="flex flex-col items-center">
                <Users className="h-8 w-8 text-primary"/>
                <p className="text-2xl font-bold">+5,000</p>
                <p className="text-sm text-muted-foreground">Alunos Satisfeitos</p>
            </div>
            <div className="flex flex-col items-center">
                <Star className="h-8 w-8 text-primary"/>
                <p className="text-2xl font-bold">4.9/5</p>
                <p className="text-sm text-muted-foreground">Avaliação Média</p>
            </div>
        </div>
      </div>
      
      <div className="space-y-4">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="bg-card shadow-md text-left">
            <CardContent className="pt-6">
              <p className="italic text-card-foreground">"{testimonial.quote}"</p>
            </CardContent>
            <CardFooter className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait" />
                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
              </Avatar>
              <span className="font-semibold text-sm">{testimonial.name}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
