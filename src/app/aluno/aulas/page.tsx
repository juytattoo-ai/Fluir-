"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Video, Calendar, Play, Sparkles, BookOpen, ArrowUpRight, User, Tag } from "lucide-react";
import { getPaymentLinks } from "@/services/paymentService";
import Link from "next/link";

export default function AlunoDashboard() {
  const { user, userProfile } = useAuth();
  const [zoomLinks, setZoomLinks] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const hasMestradoCourse = userProfile?.enrolledCourses?.includes("mestrado");
  const isMentorada = userProfile?.role === "mentorada" || userProfile?.role === "admin";

  useEffect(() => {
    async function load() {
      const data = await getPaymentLinks();

      let links: Record<string, string> = {};
      if (data.zoomLinksMestrado) {
        links = data.zoomLinksMestrado;
      } else if (data.zoomUrlMestrado) {
        // Fallback for previous general link
        links = { completo: data.zoomUrlMestrado };
      }

      setZoomLinks(links);
      setLoading(false);
    }
    load();
  }, []);

  const aulasMestrado = [
    { id: "aula1", date: "16/02", title: "Motivação e Carreira" },
    { id: "aula2", date: "23/02", title: "Estruturas Patriarcais" },
    { id: "aula3", date: "02/03", title: "Instrumentos de Pesquisa" },
    { id: "aula4", date: "09/03", title: "Questões Básicas e Línguas" },
    { id: "aula5", date: "16/03", title: "Pesquisa Quali/Quanti" },
    { id: "aula6", date: "23/03", title: "Projeto a Longo Prazo" },
  ];

  const modulosLinguagemSimples = [
    { id: "mod1", date: "Data a definir", title: "Módulo 1" },
    { id: "mod2", date: "Data a definir", title: "Módulo 2" },
    { id: "mod3", date: "Data a definir", title: "Módulo 3" },
  ];

  const aulasLibras = [
    { id: "libras1", date: "23/01", title: "Conhecendo o Universo das Pessoas Surdas" },
    { id: "libras2", date: "30/01", title: "Libras: Modalidade Visual-Espacial" },
    { id: "libras3", date: "13/02", title: "Primeiros Contatos: Vamos Sinalizar?" },
    { id: "libras4", date: "20/02", title: "Comunicação, Acessibilidade e Relações" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">
          Olá, {user?.displayName || "Pesquisadora"}!
        </h1>
        <p className="mt-2 text-muted-foreground">
          Bem-vinda à sua área de estudos.
        </p>
      </div>

      <div className="space-y-12">
        {isMentorada && (
          <div>
            <h2 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Oficina Aulas de Yoga
            </h2>
            <div className="glass-card overflow-hidden">
              <div className="bg-primary-soft/30 border-b border-primary/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                    Gratuito para Egrégora
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    Práticas Online Semanais
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-xl">
                    Um espaço de pausa, presença e reconexão com Aiza Fortuna.
                  </p>
                </div>
                <div className="shrink-0 flex flex-col gap-3 min-w-[240px]">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 px-6 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 hover:scale-105 transition-all duration-300"
                  >
                    <Video className="h-5 w-5" />
                    Acessar Sala de Yoga
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Curso: Linguagem simples na pesquisa */}
        <div>
          <h2 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            Cursos
          </h2>

          <div className="space-y-8">
            {/* Curso: Libras para além dos sinais */}
            <div className="glass-card overflow-hidden">
              <div className="bg-primary/5 border-b border-primary/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                    Novo Curso • 4 Aulas ao Vivo
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    Curso Libras para além dos sinais
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-xl">
                    Com Sandra Mara da Silva Marques Mendes (Dra. em Letras pela UNIOESTE). Encontros interativos on-line pelo Zoom.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-4 text-sm font-medium text-foreground/80">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      23, 30/01 e 13, 20/02 de 2027 • Sábados, das 9h às 11h
                    </span>
                    <span className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-primary" />
                      Investimento: R$ 197,00
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col gap-3 min-w-[220px]">
                  <Link
                    href="/contato"
                    className="flex items-center justify-center gap-2 w-full py-3 px-6 bg-primary text-primary-foreground font-bold rounded-xl shadow-sm hover:bg-primary/90 transition-all duration-300"
                  >
                    Inscrever-se
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/cursos/libras"
                    className="flex items-center justify-center gap-2 w-full py-3 px-6 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <BookOpen className="h-4 w-4" />
                    Conferir conteúdo
                  </Link>
                </div>
              </div>

              <div className="bg-white/30 p-6 sm:p-8">
                <h4 className="font-semibold text-foreground mb-4">Cronograma de Encontros:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {aulasLibras.map((aula) => (
                    <div
                      key={aula.id}
                      className="flex flex-col bg-background/50 border border-border/50 rounded-lg p-3 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex gap-3 items-center mb-2">
                        <div className="bg-primary/10 text-primary font-bold px-2 py-1 rounded text-sm shrink-0">
                          {aula.date}
                        </div>
                        <div className="text-sm font-medium text-foreground truncate">
                          {aula.title}
                        </div>
                      </div>
                      <div className="mt-auto flex items-center justify-center w-full py-1.5 text-xs font-medium text-muted-foreground bg-secondary/30 rounded border border-dashed border-border">
                        Em breve
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="bg-primary/5 border-b border-primary/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                    Novo Curso • 3 Módulos
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    Linguagem simples na pesquisa
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-xl">
                    Curso em 3 módulos ministrado pela Professora Dra. Claudia Cappelli Alo.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-4 text-sm font-medium text-foreground/80">
                    <span className="flex items-center gap-2">
                      <User className="h-4 w-4 text-primary" />
                      Professora Dra. Claudia Cappelli Alo
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      Datas a definir
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col gap-3 min-w-[220px]">
                  <Link
                    href="/contato"
                    className="flex items-center justify-center gap-2 w-full py-3 px-6 bg-primary text-primary-foreground font-bold rounded-xl shadow-sm hover:bg-primary/90 transition-all duration-300"
                  >
                    Inscrever-se
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/cursos/linguagem-simples"
                    className="flex items-center justify-center gap-2 w-full py-3 px-6 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <BookOpen className="h-4 w-4" />
                    Conferir conteúdo
                  </Link>
                </div>
              </div>

              <div className="bg-white/30 p-6 sm:p-8">
                <h4 className="font-semibold text-foreground mb-4">Módulos do Curso:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {modulosLinguagemSimples.map((modulo) => (
                    <div
                      key={modulo.id}
                      className="flex flex-col bg-background/50 border border-border/50 rounded-lg p-3 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex gap-3 items-center mb-2">
                        <div className="bg-primary/10 text-primary font-bold px-2 py-1 rounded text-xs shrink-0">
                          {modulo.date}
                        </div>
                        <div className="text-sm font-medium text-foreground truncate">
                          {modulo.title}
                        </div>
                      </div>
                      <div className="mt-auto flex items-center justify-center w-full py-1.5 text-xs font-medium text-muted-foreground bg-secondary/30 rounded border border-dashed border-border">
                        Em breve
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Curso: Preparatório para Mestrado */}
            <div className="glass-card overflow-hidden">
              <div className="bg-primary/5 border-b border-primary/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                    {hasMestradoCourse ? "Curso em Andamento" : "6 Aulas ao Vivo"}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    Preparatório para Mestrado
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-xl">
                    Ciclo completo de 6 aulas online com a professora Lenne Santos (Jornalista, Dra. em Ciência da Informação).
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-4 text-sm font-medium text-foreground/80">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      16, 23/02 e 02, 09, 16, 23/03 de 2027 • Terças-feiras, das 19h30 às 21h
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col gap-3 min-w-[220px]">
                  {hasMestradoCourse && !loading && zoomLinks.completo && (
                    <a
                      href={zoomLinks.completo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 px-6 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all duration-300"
                    >
                      <Video className="h-5 w-5" />
                      Entrar na Sala Oficial
                    </a>
                  )}
                  <Link
                    href="/cursos/mestrado/inscricao"
                    className="flex items-center justify-center gap-2 w-full py-3 px-6 bg-primary text-primary-foreground font-bold rounded-xl shadow-sm hover:bg-primary/90 transition-all duration-300"
                  >
                    Inscrever-se
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/cursos/mestrado"
                    className="flex items-center justify-center gap-2 w-full py-3 px-6 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <BookOpen className="h-4 w-4" />
                    Conferir conteúdo
                  </Link>
                </div>
              </div>

              <div className="bg-white/30 p-6 sm:p-8">
                <h4 className="font-semibold text-foreground mb-4">Cronograma de Encontros:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {aulasMestrado.map((aula) => {
                    const linkAula = hasMestradoCourse ? zoomLinks[aula.id] : "";
                    return (
                      <div
                        key={aula.id}
                        className="flex flex-col bg-background/50 border border-border/50 rounded-lg p-3 hover:border-primary/30 transition-colors"
                      >
                        <div className="flex gap-3 items-center mb-2">
                          <div className="bg-primary/10 text-primary font-bold px-2 py-1 rounded text-sm shrink-0">
                            {aula.date}
                          </div>
                          <div className="text-sm font-medium text-foreground truncate">
                            {aula.title}
                          </div>
                        </div>

                        {linkAula ? (
                          <a
                            href={linkAula}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto flex items-center justify-center gap-1.5 w-full py-1.5 text-xs font-bold bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
                          >
                            <Play className="h-3 w-3" />
                            Assistir Aula
                          </a>
                        ) : (
                          <div className="mt-auto flex items-center justify-center w-full py-1.5 text-xs font-medium text-muted-foreground bg-secondary/30 rounded border border-dashed border-border">
                            Em breve
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
