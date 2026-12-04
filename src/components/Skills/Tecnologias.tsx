import {
    siHtml5,
    siCss,
    siJavascript,
    siTypescript,
    siReact,
    siReactrouter,
    siTailwindcss,
    siReactquery,
    siSocketdotio,
    siFlutter,
    siDart,
    siNodedotjs,
    siExpress,
    siPostgresql,
    siPrisma,
    siZod,
    siPython,
    siGooglegemini,
    siWhatsapp,
    siGit,
    siGithub,
    siVercel,
    siRender,
    type SimpleIcon,
} from "simple-icons";

type Tecnologia = { nome: string; icone?: SimpleIcon };

const areas: { titulo: string; descricao: string; itens: Tecnologia[] }[] = [
    {
        titulo: "Front-end",
        descricao: "Interfaces rápidas e responsivas",
        itens: [
            { nome: "HTML", icone: siHtml5 },
            { nome: "CSS", icone: siCss },
            { nome: "JavaScript", icone: siJavascript },
            { nome: "TypeScript", icone: siTypescript },
            { nome: "React", icone: siReact },
            { nome: "React Router", icone: siReactrouter },
            { nome: "Tailwind CSS", icone: siTailwindcss },
            { nome: "TanStack Query", icone: siReactquery },
            { nome: "Socket.IO", icone: siSocketdotio },
            { nome: "Flutter", icone: siFlutter },
            { nome: "Dart", icone: siDart },
        ],
    },
    {
        titulo: "Back-end e dados",
        descricao: "APIs, regras de negócio e banco de dados",
        itens: [
            { nome: "Node.js", icone: siNodedotjs },
            { nome: "Express", icone: siExpress },
            { nome: "PostgreSQL", icone: siPostgresql },
            { nome: "Prisma", icone: siPrisma },
            { nome: "Zod", icone: siZod },
            { nome: "APIs REST" },
            { nome: "Python", icone: siPython },
        ],
    },
    {
        titulo: "IA e integrações",
        descricao: "Atendimento automático e conexão entre sistemas",
        itens: [
            { nome: "Gemini API", icone: siGooglegemini },
            { nome: "WhatsApp Cloud API", icone: siWhatsapp },
        ],
    },
    {
        titulo: "Ferramentas",
        descricao: "Versionamento, testes e publicação",
        itens: [
            { nome: "Git", icone: siGit },
            { nome: "GitHub", icone: siGithub },
            { nome: "Vercel", icone: siVercel },
            { nome: "Render", icone: siRender },
            { nome: "Playwright" },
        ],
    },
];

// Logos quase pretos (Express, GitHub, Vercel...) somem no tema escuro: esses usam a cor do texto
function corDoLogo(hex: string): string {
    const canal = (i: number) => {
        const c = parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const luminancia = 0.2126 * canal(0) + 0.7152 * canal(2) + 0.0722 * canal(4);
    return luminancia < 0.06 ? "currentColor" : `#${hex}`;
}

function Logo({ icone }: { icone: SimpleIcon }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill={corDoLogo(icone.hex)}
            aria-hidden="true"
            className="shrink-0"
        >
            <path d={icone.path} />
        </svg>
    );
}

export function Tecnologias() {
    return (
        <div className="box-content mx-auto max-w-6xl px-4 sm:px-6 mt-16 sm:mt-24">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-balance">
                Tecnologias
            </h2>

            {/* Uma linha por área: nome à esquerda, logos à direita. Sem buracos na grade. */}
            <div className="mt-10 divide-y divide-border border-y border-border">
                {areas.map((area) => (
                    <div
                        key={area.titulo}
                        className="grid gap-4 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-8"
                    >
                        <div>
                            <h3 className="font-display text-lg font-semibold text-heading">
                                {area.titulo}
                            </h3>
                            <p className="font-body text-sm text-text-tertiary mt-1">
                                {area.descricao}
                            </p>
                        </div>

                        <div>
                            <ul className="flex flex-wrap gap-2">
                                {area.itens.map((item) => (
                                    <li
                                        key={item.nome}
                                        translate="no"
                                        className="inline-flex h-10 items-center gap-2 rounded-btn border border-border bg-surface px-3 font-body text-sm text-heading transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-text-tertiary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                    >
                                        {item.icone && <Logo icone={item.icone} />}
                                        {item.nome}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
