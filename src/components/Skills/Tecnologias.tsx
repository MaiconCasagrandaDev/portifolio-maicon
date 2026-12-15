import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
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
import logoPlaywright from "../../assets/icons/playwright.svg";
import { seguirMouse } from "../ui/spotlight";

// O simple-icons não tem o Playwright: ele usa o logo oficial colorido (devicon) como imagem
type Tecnologia = { nome: string; icone: SimpleIcon | string };

// 24 tecnologias: fecha certinho em 3, 4 e 6 colunas, sem célula vazia no fim da grade
const areas: { area: string; itens: Tecnologia[] }[] = [
    {
        area: "front-end",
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
        area: "back-end",
        itens: [
            { nome: "Node.js", icone: siNodedotjs },
            { nome: "Express", icone: siExpress },
            { nome: "PostgreSQL", icone: siPostgresql },
            { nome: "Prisma", icone: siPrisma },
            { nome: "Zod", icone: siZod },
            { nome: "Python", icone: siPython },
        ],
    },
    {
        area: "ia",
        itens: [
            { nome: "Gemini API", icone: siGooglegemini },
            { nome: "WhatsApp Cloud API", icone: siWhatsapp },
        ],
    },
    {
        area: "ferramentas",
        itens: [
            { nome: "Git", icone: siGit },
            { nome: "GitHub", icone: siGithub },
            { nome: "Vercel", icone: siVercel },
            { nome: "Render", icone: siRender },
            { nome: "Playwright", icone: logoPlaywright },
        ],
    },
];

const total = areas.reduce((soma, a) => soma + a.itens.length, 0);

// Logos quase pretos (Express, GitHub, Vercel...) somem no tema escuro: esses usam a cor do texto
function corDoLogo(hex: string): string {
    const canal = (i: number) => {
        const c = parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const luminancia = 0.2126 * canal(0) + 0.7152 * canal(2) + 0.0722 * canal(4);
    return luminancia < 0.06 ? "currentColor" : `#${hex}`;
}

// Cinza parado; a cor da marca aparece no hover (ou no toque) e o logo sobe 2px
const classeLogo =
    "size-6 sm:size-7.5 transition-[fill,filter,opacity,transform] duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0";

function Logo({ icone }: { icone: SimpleIcon | string }) {
    if (typeof icone === "string") {
        return (
            <img
                src={icone}
                alt=""
                width={30}
                height={30}
                className={`${classeLogo} opacity-75 grayscale group-hover:opacity-100 group-hover:grayscale-0`}
            />
        );
    }
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            style={{ "--marca": corDoLogo(icone.hex) } as CSSProperties}
            className={`${classeLogo} fill-text-tertiary group-hover:fill-(--marca)`}
        >
            <path d={icone.path} />
        </svg>
    );
}

// As linhas da grade acendem perto do mouse (--gx e --gy, ver .grade-tec em globals.css)
function acenderLinhas(e: PointerEvent<HTMLElement>) {
    const grade = e.currentTarget;
    if (e.pointerType !== "mouse" || grade.classList.contains("rolagem")) return;
    const caixa = grade.getBoundingClientRect();
    grade.style.setProperty("--gx", `${e.clientX - caixa.left}px`);
    grade.style.setProperty("--gy", `${e.clientY - caixa.top}px`);
}

function apagarLinhas(e: PointerEvent<HTMLElement>) {
    if (e.currentTarget.classList.contains("rolagem")) return;
    e.currentTarget.style.removeProperty("--gx");
    e.currentTarget.style.removeProperty("--gy");
}

// No celular (sem mouse) a mesma luz segue a rolagem: fica a 45% da altura da tela e desce pela grade
// em zigue-zague entre as colunas. A célula por onde ela passa acende (.acesa) e apaga devagar, deixando rastro.
// Parou de rolar, a luz para. Com "reduzir movimento" não roda.
function useLuzDaRolagem() {
    const ref = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const grade = ref.current;
        if (!grade) return;
        const celulas = [...grade.children] as HTMLElement[];
        const semMouse = window.matchMedia("(hover: none), (max-width: 767px)");
        const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
        let quadro = 0;

        function apagar() {
            grade!.style.removeProperty("--gx");
            grade!.style.removeProperty("--gy");
            celulas.forEach((c) => c.classList.remove("acesa"));
        }

        function posicionar() {
            quadro = 0;
            const caixa = grade!.getBoundingClientRect();
            const y = window.innerHeight * 0.45 - caixa.top;
            if (y < -150 || y > caixa.height + 150) return apagar();
            const x = caixa.width * (0.5 + 0.38 * Math.sin(y / 95));
            grade!.style.setProperty("--gx", `${x}px`);
            grade!.style.setProperty("--gy", `${y}px`);
            // Acende só a célula mais perto da luz, para sempre ter uma acesa enquanto ela passa
            let maisPerto: HTMLElement | null = null;
            let menor = Infinity;
            for (const celula of celulas) {
                const c = celula.getBoundingClientRect();
                const d = Math.hypot(c.left - caixa.left + c.width / 2 - x, c.top - caixa.top + c.height / 2 - y);
                if (d < menor) {
                    menor = d;
                    maisPerto = celula;
                }
            }
            celulas.forEach((c) => c.classList.toggle("acesa", c === maisPerto && menor < 90));
        }

        function aoRolar() {
            if (!quadro) quadro = requestAnimationFrame(posicionar);
        }

        function ligar() {
            window.removeEventListener("scroll", aoRolar);
            cancelAnimationFrame(quadro);
            quadro = 0;
            grade!.classList.remove("rolagem");
            apagar();
            if (reduzir.matches || !semMouse.matches) return;
            grade!.classList.add("rolagem");
            window.addEventListener("scroll", aoRolar, { passive: true });
            aoRolar();
        }

        ligar();
        semMouse.addEventListener("change", ligar);
        reduzir.addEventListener("change", ligar);
        return () => {
            semMouse.removeEventListener("change", ligar);
            reduzir.removeEventListener("change", ligar);
            window.removeEventListener("scroll", aoRolar);
            cancelAnimationFrame(quadro);
            grade.classList.remove("rolagem");
        };
    }, []);

    return ref;
}

export function Tecnologias() {
    const gradeRef = useLuzDaRolagem();

    return (
        <div className="box-content mx-auto max-w-6xl px-4 sm:px-6 mt-16 sm:mt-24">
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                <div>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-balance">
                        Tecnologias
                    </h2>
                    <p className="mt-2 font-body text-base text-text-tertiary">
                        O que uso nos projetos, da interface ao deploy.
                    </p>
                </div>
                <p className="pb-0.5 font-mono text-[13px] text-text-tertiary">
                    {total} tecnologias · {areas.length} áreas
                </p>
            </div>

            {/* Grade de logos: as linhas são o fundo aparecendo no gap de 1px entre as células.
                A área aparece como comentário só na célula onde o grupo começa. */}
            <ul
                ref={gradeRef}
                onPointerMove={acenderLinhas}
                onPointerLeave={apagarLinhas}
                className="grade-tec mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-card border border-border sm:grid-cols-4 lg:grid-cols-6"
            >
                {areas.flatMap(({ area, itens }) =>
                    itens.map((item, i) => (
                        <li
                            key={item.nome}
                            translate="no"
                            onPointerMove={seguirMouse}
                            className="luz-tec group relative flex h-24 flex-col items-center justify-center gap-2.5 bg-background px-1.5 pt-5.5 pb-2.5 transition-colors duration-200 hover:bg-surface motion-reduce:transition-none sm:h-29 sm:gap-3 sm:px-2 sm:pt-6.5 sm:pb-3 lg:h-32"
                        >
                            {i === 0 && (
                                <span className="absolute top-2 left-2 whitespace-nowrap font-mono text-[10px] text-text-tertiary sm:left-2.5 sm:text-[11px]">
                                    <span aria-hidden="true">{"// "}</span>{area}
                                </span>
                            )}
                            <Logo icone={item.icone} />
                            <span className="text-center font-body text-[12.5px] leading-tight text-text-secondary transition-colors duration-200 group-hover:text-heading sm:text-sm">
                                {item.nome}
                            </span>
                        </li>
                    )),
                )}
            </ul>
        </div>
    );
}
