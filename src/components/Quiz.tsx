import { useState } from "react";

type Question = { id: string; title: string; options: string[] };

const QUESTIONS: Question[] = [
  {
    id: "renda",
    title: "Qual é a sua renda mensal hoje?",
    options: ["Até R$ 2.000", "R$ 2.000 a R$ 5.000", "R$ 5.000 a R$ 10.000", "Acima de R$ 10.000"],
  },
  {
    id: "vermelho",
    title: "Você termina o mês no vermelho?",
    options: ["Sempre", "Quase todo mês", "Às vezes", "Nunca, sobra dinheiro"],
  },
  {
    id: "desafio",
    title: "Qual é o seu maior desafio financeiro hoje?",
    options: ["Compras por impulso", "Falta de organização", "Falta de renda", "Dívidas acumuladas"],
  },
  {
    id: "tempo",
    title: "Quanto tempo você dedica a aprender sobre dinheiro?",
    options: ["Nenhum", "Menos de 1h por semana", "1 a 3h por semana", "Mais de 3h por semana"],
  },
  {
    id: "compromisso",
    title: "Você está pronto para 30 dias de mudança real?",
    options: ["Sim, começo hoje", "Sim, mas com medo", "Talvez", "Só quero entender melhor"],
  },
];

export function Quiz({ onComplete }: { onComplete: (answers: Record<string, string>) => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const q = QUESTIONS[step]!;
  const progress = (step / QUESTIONS.length) * 100;

  function pick(option: string) {
    const next = { ...answers, [q.id]: option };
    setAnswers(next);
    if (step === QUESTIONS.length - 1) {
      onComplete(next);
    } else {
      setStep(step + 1);
    }
  }

  return (
    <div className="glass glow mx-auto w-full max-w-2xl rounded-3xl p-8 sm:p-10">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        <span>
          Pergunta {step + 1} de {QUESTIONS.length}
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${Math.max(progress, 6)}%`, background: "var(--gradient-blue)" }}
        />
      </div>

      <h3 className="mt-8 text-2xl leading-tight sm:text-3xl">{q.title}</h3>

      <div className="mt-6 grid gap-3">
        {q.options.map((option) => (
          <button
            key={option}
            onClick={() => pick(option)}
            className="group w-full rounded-2xl border border-border bg-secondary/40 px-5 py-4 text-left text-base font-semibold text-foreground transition-all hover:border-primary hover:bg-secondary hover:shadow-[var(--shadow-glow)]"
          >
            <span className="mr-3 inline-block h-2 w-2 rounded-full bg-primary opacity-60 transition-opacity group-hover:opacity-100" />
            {option}
          </button>
        ))}
      </div>

      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="mt-6 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Voltar
        </button>
      )}
    </div>
  );
}

export { QUESTIONS };