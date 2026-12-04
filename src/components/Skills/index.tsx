import { Sobre } from "./Sobre";
import { Tecnologias } from "./Tecnologias";

// Sem animação de entrada da seção: o movimento fica no texto que acende e no hover
function Skills() {
    return (
        <section id="skills" className="scroll-mt-20 sm:scroll-mt-24 py-8 sm:py-12">
            <Sobre />
            <Tecnologias />
        </section>
    );
}

export default Skills;
