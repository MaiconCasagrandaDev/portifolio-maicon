import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";


export function Layout() {
    return (
        <>
            {/* Primeiro item do Tab: leva direto ao conteúdo, pulando o menu */}
            <a
                href="#conteudo"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-60 focus:rounded-btn focus:bg-button focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
                Pular para o conteúdo
            </a>
            <Header />
            <main id="conteudo" tabIndex={-1} className="outline-none">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
