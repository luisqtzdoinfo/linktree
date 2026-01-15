import { ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/20 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-md flex-col items-center justify-center p-4 text-center">
        <h1 className="font-headline text-xl font-bold tracking-wide text-foreground">
          Destrave o Segredo do Milhão
        </h1>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          O caminho comprovado para sua liberdade financeira.
        </p>
      </div>
    </header>
  );
}
