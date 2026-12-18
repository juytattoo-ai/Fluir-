import { GraduationCap, BookOpen, Link as LinkIcon, PlayCircle, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Defesas e Publicações | FLUIR+",
};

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
    title: "Defesas",
    description: "Acompanhe e celebre as defesas de dissertações e teses da nossa egrégora.",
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
  {
    id: "lattes",
    title: "Lattes",
    description: "Acesso aos currículos Lattes das integrantes da rede FLUIR+.",
    icon: LinkIcon,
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

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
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
