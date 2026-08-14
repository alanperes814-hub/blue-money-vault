import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Quiz } from "@/components/Quiz";
import heroBundle from "@/assets/hero-bundle.jpg";

const CHECKOUT_MONTHLY = "https://pay.kiwify.com.br/CHECKOUT_MENSAL_AQUI";
const CHECKOUT_ANNUAL = "https://pay.kiwify.com.br/CHECKOUT_ANUAL_AQUI";

const TITLE = "A Mente do Dinheiro — Ecossistema Completo Dravix";
const DESCRIPTION =
  "Ebook, Reprogramação Mental de 7 Dias, Desafio de 30 Dias, Diário Financeiro e o app NUMA. Transforme sua relação com o dinheiro.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PRODUCTS = [
  {
    tag: "01",
    name: "Ebook A Mente do Dinheiro",
    desc: "O mapa completo da psicologia financeira: por que você gasta, sabota e repete padrões — e como quebrar esse ciclo.",
  },
  {
    tag: "02",
    name: "Reprogramação Mental de 7 Dias",
    desc: "Sete sessões guiadas para reescrever suas crenças sobre dinheiro, uma camada por dia.",
  },
  {
    tag: "03",
    name: "Desafio de 30 Dias",
    desc: "Um plano de ação diário, curto e prático, que transforma teoria em hábito financeiro real.",
  },
  {
    tag: "04",
    name: "Diário Financeiro",
    desc: "O sistema de registro que revela para onde seu dinheiro (e sua energia) está indo de verdade.",
  },
  {
    tag: "05",
    name: "Aplicativo NUMA",
    desc: "Seu copiloto financeiro: metas, acompanhamento e clareza total na palma da mão.",
  },
];

const AUDIENCE = [
  "Você termina o mês no vermelho mesmo ganhando bem",
  "Você compra por impulso e se arrepende depois",
  "Você já tentou planilhas e desistiu na primeira semana",
  "Você quer organizar a vida financeira sem virar planilheiro",
  "Você sente ansiedade toda vez que abre o extrato",
  "Você quer construir uma mentalidade de longo prazo",
];

const TESTIMONIALS = [
  {
    name: "Marina R.",
    text: "Em 30 dias eu saí do vermelho pela primeira vez em três anos. O que mudou não foi o salário, foi a cabeça.",
  },
  {
    name: "Diego A.",
    text: "O diário financeiro me mostrou que eu gastava R$ 900 por mês em coisas que nem lembrava. Absurdo.",
  },
  {
    name: "Camila F.",
    text: "A reprogramação de 7 dias é o tipo de conteúdo que você sente funcionando enquanto faz.",
  },
];

function CTA({ children, href = CHECKOUT_ANNUAL, size = "lg" }: { children: React.ReactNode; href?: string; size?: "lg" | "md" }) {
  return (
    <a
      href={href}
      className={`glow inline-flex items-center justify-center rounded-full font-extrabold tracking-tight text-primary-foreground transition-transform hover:scale-[1.02] ${
        size === "lg" ? "px-10 py-5 text-lg sm:text-xl" : "px-7 py-3.5 text-base"
      }`}
      style={{ background: "var(--gradient-blue)" }}
    >
      {children}
    </a>
  );
}

function Index() {
  const [unlocked, setUnlocked] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const offerRef = useRef<HTMLDivElement>(null);

  function handleComplete(a: Record<string, string>) {
    setAnswers(a);
    setUnlocked(true);
    setTimeout(() => offerRef.current?.scrollIntoView({ behavior: "smooth" }), 80);
  }

  return (
    <main className="min-h-screen bg-background">
      {/* HERO */}
      <section className="bg-hero relative overflow-hidden px-6 pb-24 pt-24 sm:pt-32">
        <div className="mx-auto max-w-5xl text-center">
          <span className="glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.28em] text-muted-foreground">
            Dravix
          </span>
          <h1 className="mt-8 text-5xl leading-[0.95] sm:text-7xl md:text-8xl">
            A Mente
            <br />
            <span className="text-gradient-blue">do Dinheiro</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            O ecossistema completo para transformar a sua relação com o dinheiro — começando pela
            única coisa que sempre esteve no controle: a sua mente.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href="#quiz"
              className="glow inline-flex items-center justify-center rounded-full px-10 py-5 text-lg font-extrabold text-primary-foreground transition-transform hover:scale-[1.02]"
              style={{ background: "var(--gradient-blue)" }}
            >
              Descobrir meu perfil financeiro
            </a>
            <p className="text-sm text-muted-foreground">
              5 produtos · acesso imediato · 7 dias de garantia
            </p>
          </div>

          <div className="glass glow mx-auto mt-16 overflow-hidden rounded-[2rem] p-2">
            <img
              src={heroBundle}
              alt="Os cinco produtos do ecossistema A Mente do Dinheiro"
              width={1408}
              height={1008}
              className="w-full rounded-[1.6rem]"
            />
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-5">
            {PRODUCTS.map((p) => (
              <div key={p.tag} className="glass rounded-2xl px-4 py-5">
                <p className="text-xs font-bold tracking-[0.2em] text-primary">{p.tag}</p>
                <p className="mt-2 text-sm font-bold leading-snug">{p.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUTOS */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-3xl text-4xl leading-[1.05] sm:text-6xl">
            Cinco peças.
            <br />
            <span className="text-muted-foreground">Um sistema só.</span>
          </h2>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {PRODUCTS.map((p, i) => (
              <div
                key={p.tag}
                className={`glass rounded-3xl p-8 transition-shadow hover:shadow-[var(--shadow-glow)] ${
                  i === PRODUCTS.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <p className="text-xs font-bold tracking-[0.3em] text-primary">{p.tag}</p>
                <h3 className="mt-4 text-2xl leading-tight sm:text-3xl">{p.name}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-4xl leading-[1.05] sm:text-6xl">Para quem é</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {AUDIENCE.map((a) => (
              <div key={a} className="flex items-start gap-4 rounded-2xl bg-secondary/40 p-6">
                <span
                  className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: "var(--gradient-blue)" }}
                />
                <p className="font-semibold leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUIZ */}
      <section id="quiz" className="bg-hero px-6 py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl leading-[1.05] sm:text-6xl">
            Antes do preço,
            <br />
            <span className="text-gradient-blue">o diagnóstico.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Responda 5 perguntas rápidas e libere sua oferta personalizada.
          </p>
        </div>
        <div className="mt-14">
          {unlocked ? (
            <div className="glass mx-auto max-w-2xl rounded-3xl p-10 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-primary">
                Diagnóstico concluído
              </p>
              <h3 className="mt-4 text-3xl">Sua oferta foi liberada</h3>
              <p className="mt-3 text-muted-foreground">
                Role para baixo para ver o plano montado a partir das suas respostas.
              </p>
            </div>
          ) : (
            <Quiz onComplete={handleComplete} />
          )}
        </div>
      </section>

      {/* OFERTA (revelada) */}
      {unlocked && (
        <div ref={offerRef}>
          <section className="px-6 py-28">
            <div className="mx-auto max-w-5xl">
              <div className="glass glow rounded-[2rem] p-8 sm:p-14">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-primary">
                  Oferta personalizada
                </p>
                <h2 className="mt-5 text-4xl leading-[1.05] sm:text-6xl">
                  Seu maior travamento hoje:
                  <br />
                  <span className="text-gradient-blue">
                    {answers["desafio"] ?? "sua relação com o dinheiro"}
                  </span>
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Com base nas suas respostas, o ecossistema completo é o caminho mais curto: o
                  ebook trata a raiz, a reprogramação de 7 dias muda o padrão, o desafio de 30 dias
                  cria o hábito, o diário mantém a consciência e o NUMA sustenta tudo no dia a dia.
                </p>

                <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-center">
                  <div className="space-y-3">
                    {[
                      ["Ebook A Mente do Dinheiro", "R$ 97"],
                      ["Reprogramação Mental de 7 Dias", "R$ 197"],
                      ["Desafio de 30 Dias", "R$ 247"],
                      ["Diário Financeiro", "R$ 67"],
                      ["Aplicativo NUMA", "R$ 189"],
                    ].map(([item, price]) => (
                      <div
                        key={item}
                        className="flex items-center justify-between border-b border-border pb-3 text-sm"
                      >
                        <span className="font-semibold">{item}</span>
                        <span className="text-muted-foreground">{price}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 text-sm">
                      <span className="font-bold">Valor total</span>
                      <span className="font-bold text-muted-foreground line-through">R$ 797</span>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-secondary/50 p-10 text-center">
                    <p className="text-sm font-semibold text-muted-foreground">Escolha a forma de pagamento</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-border bg-background/40 p-5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Mensal</p>
                        <p className="mt-2 text-4xl font-extrabold">R$ 27</p>
                        <p className="mt-1 text-xs text-muted-foreground">por mês</p>
                        <div className="mt-5">
                          <CTA href={CHECKOUT_MONTHLY} size="md">Assinar mensal</CTA>
                        </div>
                      </div>
                      <div className="rounded-2xl border border-primary/40 bg-background/40 p-5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Anual</p>
                        <p className="mt-2 text-4xl font-extrabold">Plano anual</p>
                        <p className="mt-1 text-xs text-muted-foreground">pagamento anual</p>
                        <div className="mt-5">
                          <CTA href={CHECKOUT_ANNUAL} size="md">Assinar anual</CTA>
                        </div>
                      </div>
                    </div>
                    <p className="mt-6 text-xs text-muted-foreground">
                      Acesso imediato · Garantia incondicional de 7 dias
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PROVA SOCIAL */}
          <section className="px-6 pb-28">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-4xl leading-[1.05] sm:text-5xl">
                Quem já mudou
                <br />
                <span className="text-muted-foreground">a própria mente.</span>
              </h2>
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {TESTIMONIALS.map((t) => (
                  <div key={t.name} className="glass rounded-3xl p-8">
                    <p className="leading-relaxed text-muted-foreground">"{t.text}"</p>
                    <p className="mt-6 text-sm font-bold">{t.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA FINAL */}
          <section className="bg-hero px-6 py-32 text-center">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-4xl leading-[1.02] sm:text-6xl">
                O dinheiro segue
                <br />
                <span className="text-gradient-blue">a sua mente.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
                Escolha mensal ou anual e comece hoje.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <CTA href={CHECKOUT_MONTHLY}>Mensal · R$ 27/mês</CTA>
                <CTA href={CHECKOUT_ANNUAL}>Anual · melhor condição</CTA>
              </div>
            </div>
          </section>
        </div>
      )}

      <footer className="border-t border-border px-6 py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-display text-xl font-extrabold tracking-[0.3em]">DRAVIX</p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dravix. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
