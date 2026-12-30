import Image from "next/image";
import { GraduationCap, BookOpen, Link as LinkIcon, PlayCircle, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Defesas e Publicações | FLUIR+",
};

type FeaturedEntrevista = {
  id: string;
  researcher: string;
  image: string;
  lattesUrl: string;
  thesisTitle: string;
  bio: string[];
  videoUrl: string;
};

const featuredEntrevistas: FeaturedEntrevista[] = [
  {
    id: "F3NKI4XyLq0",
    researcher: "Maria Alice Pereira da Silva",
    image: "/maria-alice-silva.jpg",
    lattesUrl: "http://lattes.cnpq.br/2407501124116330",
    thesisTitle:
      "A Governança Espiritual: o sagrado afro-brasileiro na edificação do Memorial do Parque Pedra de Xangô.",
    bio: [
      "Graduada em Direito pela Universidade Católica do Salvador (1989), é Mestre (2017) e Doutora (2023) em Arquitetura e Urbanismo pela Universidade Federal da Bahia (UFBA), com pesquisa voltada às relações entre patrimônio cultural, religiosidades afro-brasileiras, governança territorial e espaço urbano.",
      "Desenvolveu tese sobre a governança espiritual afro-brasileira no Memorial do Parque Pedra de Xangô. Atualmente é pós-doutoranda no Programa de Pós-Graduação em Desenvolvimento Regional e Urbano (PPDRU) da Universidade Salvador (UNIFACS), com pesquisa sobre o Morro da Pedra de Oxóssi, em Maraú (BA), com enfoque nas intersecções entre governança espiritual afro-brasileira, patrimônio cultural, territorialidades tradicionais e processos de desenvolvimento urbano.",
      "Atua como professora de Direito na UNIFACS e professora colaboradora do Escritório Público de Arquitetura e Engenharia (EPAE/UNIFACS). É vice-líder do Grupo de Pesquisa CLIMA.PATRI Laboratório Patrimônio e Projeto Bioclimático (UNIFACS/Arquitetura e Urbanismo) e membro dos grupos de pesquisa NEPAC Núcleo de Pesquisa em Direito do Patrimônio Cultural (UFOP/Direito), EtniCidades Grupo de Estudos Étnico-Raciais em Arquitetura e Urbanismo (UFBA/Arquitetura e Urbanismo) e GTPJUS Grupo Transdisciplinar em Pesquisa Jurídica para uma Sociedade Sustentável (UFSC/Direito).",
      "É, ainda, titular da PX Assessoria, Consultoria, Projetos Ambientais e Culturais Ltda. Desenvolve pesquisas e atividades profissionais nas áreas de Direito do Patrimônio Cultural, direitos dos povos indígenas e das comunidades tradicionais, patrimônio cultural material e imaterial, patrimônio afro-brasileiro, governança territorial, justiça ambiental, justiça climática, planejamento urbano e redes de parques urbanos, com ênfase na proteção de territórios sagrados afro-brasileiros e na interface entre Direito, patrimônio cultural, urbanismo e políticas públicas.",
    ],
    videoUrl: "https://www.youtube.com/watch?v=F3NKI4XyLq0",
  },
];

const entrevistaVideos = [
  {
    id: "PgZajpAJsZ4",
    title: "Entrevista — Defesa bem sucedida",
    url: "https://youtu.be/PgZajpAJsZ4",
  },
];

const sections = [
  {
    id: "defesas",
    title: "Defesas anunciadas",
    description: "Acompanhe e celebre as defesas anunciadas de dissertações e teses da nossa egrégora.",
    icon: GraduationCap,
  },
  {
    id: "defesas-bem-sucedidas",
    title: "Defesas bem sucedidas",
    description: "Assista às entrevistas com pesquisadoras da nossa comunidade que celebraram suas defesas.",
    icon: PlayCircle,
  },
  {
    id: "publicacoes",
    title: "Publicações",
    description: "Artigos científicos, livros e capítulos publicados pelas nossas pesquisadoras.",
    icon: BookOpen,
  },
];

export default function DefesasPublicacoesPage() {
  return (
    <div className="bg-background min-h-[80vh] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground sm:text-5xl">Defesas e Publicações</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            O espaço dedicado a celebrar e divulgar as conquistas acadêmicas da nossa comunidade.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {sections.map((item) => (
            <div key={item.id} className="flex flex-col glass-card p-8 group hover:border-primary/50 transition-colors text-center items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary transition-colors mb-6">
                <item.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-muted-foreground flex-1">
                {item.description}
              </p>
              <div className="mt-8">
                <a href={`#${item.id}`} className="inline-flex rounded-full bg-primary/10 px-6 py-2 text-sm font-semibold text-primary shadow-sm hover:bg-primary hover:text-primary-foreground transition-colors items-center gap-2">
                  Ver {item.title.toLowerCase()}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-32 space-y-32 pb-32">
        {sections.map((item) => (
          <div key={`${item.id}-section`} id={item.id} className="scroll-mt-32 pt-16 border-t border-border/40">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-foreground">{item.title}</h2>
            </div>

            {item.id === "defesas-bem-sucedidas" ? (
              <div className="space-y-12">
                {featuredEntrevistas.map((entrevista) => (
                  <article
                    key={entrevista.id}
                    className="glass-card overflow-hidden border border-primary/15 p-6 sm:p-8 lg:p-10 space-y-8"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-4 space-y-4">
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-primary/15 shadow-md bg-primary-soft/20">
                          <Image
                            src={entrevista.image}
                            alt={entrevista.researcher}
                            width={795}
                            height={1200}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                          <a
                            href={entrevista.lattesUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <LinkIcon className="h-4 w-4" />
                            Currículo Lattes
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={entrevista.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-background/60 px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                          >
                            <PlayCircle className="h-4 w-4 text-primary" />
                            Assistir no YouTube
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>

                      <div className="lg:col-span-8 space-y-6">
                        <div className="space-y-2">
                          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                            Apresentando a pesquisadora
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">
                            {entrevista.researcher}
                          </h3>
                        </div>

                        <div className="rounded-2xl border border-primary/15 bg-primary-soft/15 p-5 space-y-1.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Título da tese
                          </p>
                          <p className="text-base sm:text-lg font-serif font-semibold text-foreground leading-snug">
                            {entrevista.thesisTitle}
                          </p>
                        </div>

                        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-foreground/85">
                          {entrevista.bio.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border/40 pt-8 space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="text-lg font-serif font-semibold text-foreground">
                          Entrevista — {entrevista.researcher}
                        </h4>
                        <a
                          href={entrevista.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors shrink-0"
                        >
                          YouTube
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                      <div className="relative aspect-video w-full max-w-4xl mx-auto overflow-hidden rounded-2xl bg-black shadow-md">
                        <iframe
                          src={`https://www.youtube.com/embed/${entrevista.id}`}
                          title={`Entrevista — ${entrevista.researcher}`}
                          className="absolute inset-0 h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  </article>
                ))}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {entrevistaVideos.map((video) => (
                    <div key={video.id} className="glass-card overflow-hidden flex flex-col border border-primary/15">
                      <div className="relative aspect-video w-full bg-black">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}`}
                          title={video.title}
                          className="absolute inset-0 h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </div>
                      <div className="p-6 flex items-center justify-between gap-4">
                        <h3 className="text-lg font-serif font-semibold text-foreground">
                          {video.title}
                        </h3>
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors shrink-0"
                        >
                          YouTube
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="glass-card p-16 flex flex-col items-center justify-center min-h-[400px] text-center border-dashed border-2 border-primary/20 bg-primary-soft/10">
                <item.icon className="h-16 w-16 text-primary/30 mb-6" />
                <h3 className="text-2xl font-semibold text-foreground mb-4">Página em Construção</h3>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Estamos preparando os conteúdos de <strong>{item.title.toLowerCase()}</strong>. Em breve você encontrará todas as informações aqui.
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
