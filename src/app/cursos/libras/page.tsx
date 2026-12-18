import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Clock,
  MonitorPlay,
  User,
  BookOpen,
  ExternalLink,
  ArrowUpRight,
  Tag,
} from "lucide-react";

export const metadata = {
  title: "Curso Libras para além dos sinais | FLUIR+",
};

const learningPoints = [
  "Conhecer aspectos históricos, linguísticos e legais relacionados à Libras.",
  "Compreender a surdez para além da perspectiva exclusivamente clínica, considerando as dimensões linguística, cultural e identitária.",
  "Identificar características da modalidade visual-espacial e aspectos da organização linguística da Libras.",
  "Reconhecer manifestações culturais e produções artísticas e literárias da comunidade surda.",
  "Experimentar sinais e expressões básicas da Libras em situações cotidianas.",
  "Refletir sobre barreiras comunicacionais e possibilidades de promoção da acessibilidade linguística.",
];

const aulas = [
  {
    number: "01",
    date: "23 de janeiro",
    title: "CONHECENDO O UNIVERSO DAS PESSOAS SURDAS",
    desc: "Compreensão da comunidade surda, suas identidades, experiências, formas de interação e manifestações culturais, desconstruindo mitos e preconceitos sobre a surdez.",
  },
  {
    number: "02",
    date: "30 de janeiro",
    title: "LIBRAS: UMA LÍNGUA EM SUA MODALIDADE VISUAL-ESPACIAL",
    desc: "Conhecimento da Libras como língua natural, sua história, reconhecimento legal e características linguísticas e gramaticais.",
  },
  {
    number: "03",
    date: "13 de fevereiro",
    title: "PRIMEIROS CONTATOS COM A LIBRAS: VAMOS SINALIZAR?",
    desc: "Aprendizagem introdutória de sinais e expressões do cotidiano, alfabeto manual, cumprimentos e pequenas interações em Libras.",
  },
  {
    number: "04",
    date: "20 de fevereiro",
    title: "COMUNICAÇÃO, ACESSIBILIDADE E RELAÇÕES ENTRE SURDOS E OUVINTES",
    desc: "Reflexão sobre as barreiras comunicacionais, as possibilidades de interação e a importância da acessibilidade linguística e do respeito à diversidade.",
  },
];

export default function CursoLibrasPage() {
  return (
    <div className="bg-background min-h-screen py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-12">
        <Link
          href="/cursos"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para Cursos
        </Link>

        {/* Header */}
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-primary ring-1 ring-inset ring-primary/20 bg-primary/5">
            ✨ Curso de Libras • 4 Aulas ao Vivo
          </div>
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-5xl leading-tight">
            Curso Libras para além dos sinais
          </h1>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p className="text-xl font-medium text-foreground">
              Você conhece Libras?
            </p>
            <p>
              Muito além dos sinais, existe uma língua, uma cultura e um universo de experiências a descobrir!
            </p>
            <p>
              Venha conhecer a Língua Brasileira de Sinais, aproximar-se da cultura surda e descobrir novas possibilidades de comunicação. Uma oportunidade para aprender, conhecer e ampliar horizontes, oferecida por{" "}
              <strong>Sandra Mara da Silva Marques Mendes (Dra. em Letras pela UNIOESTE)</strong>.
            </p>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-card p-6 flex items-start gap-4">
            <Calendar className="h-6 w-6 text-primary shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Datas das Aulas</h3>
              <p className="text-sm text-muted-foreground mt-1">
                23, 30 de janeiro e 13 e 20 de fevereiro de 2027
              </p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-start gap-4">
            <Clock className="h-6 w-6 text-primary shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Horário</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Sábados, das 9h às 11h (Ao Vivo)
              </p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-start gap-4">
            <MonitorPlay className="h-6 w-6 text-primary shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Formato</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Encontros interativos on-line através do Zoom.
              </p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-start gap-4">
            <Tag className="h-6 w-6 text-primary shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Investimento</h3>
              <p className="text-sm text-muted-foreground mt-1">
                <span className="font-bold text-foreground">R$ 197,00</span> (Ciclo completo de 4 aulas ao vivo)
              </p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-start gap-4 sm:col-span-2">
            <User className="h-6 w-6 text-primary shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Ministrante</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Sandra Mara da Silva Marques Mendes (Dra. em Letras pela UNIOESTE)
              </p>
            </div>
          </div>
        </div>

        {/* What you will learn */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif font-bold text-foreground">
            O que você vai aprender:
          </h2>
          <ul className="space-y-4">
            {learningPoints.map((item, idx) => (
              <li key={idx} className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modules / Schedule */}
        <div className="space-y-6 pt-8 border-t border-primary/10">
          <h2 className="text-2xl font-serif font-bold text-foreground">
            Cronograma de Aulas
          </h2>
          <div className="space-y-4">
            {aulas.map((aula) => (
              <div
                key={aula.number}
                className="glass-card p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
              >
                <div className="shrink-0 text-center md:text-left md:min-w-[115px]">
                  <span className="block text-xs font-bold text-primary uppercase tracking-wider">
                    Aula {aula.number}
                  </span>
                  <span className="block text-sm font-medium text-foreground">
                    {aula.date}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-foreground">{aula.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{aula.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Material de Apoio */}
        <div className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-primary/20 bg-primary-soft/10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-foreground">
                Leitura Recomendada
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Livro: <strong>Libras — Que Língua é Essa?</strong>
              </p>
            </div>
          </div>
          <a
            href="https://pt.scribd.com/document/506772646/LIVRO-Libras-Que-Lingua-e-Essa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary px-6 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors shrink-0"
          >
            Acessar Livro
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* CTA */}
        <div className="glass-card p-8 md:p-12 text-center bg-primary-soft/10 border-primary/20 mt-12 rounded-3xl">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
            Pronta para conhecer Libras para além dos sinais?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Garanta sua vaga nos encontros ao vivo de janeiro e fevereiro de 2027 por <strong>R$ 197,00</strong>.
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-sm hover:bg-primary/90 transition-transform hover:scale-105"
          >
            Inscrever-se
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
