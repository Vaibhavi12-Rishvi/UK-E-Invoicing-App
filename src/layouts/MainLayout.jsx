import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import FloatingWidgets from "../components/FloatingWidgets";

function Layout() {
    const { pathname, hash } = useLocation();

    // scroll to #anchor links (and back to top on route change)
    useEffect(() => {
        if (hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    return (
        <>
        <Header />
        <main>
            <Outlet />
        </main>
        <Footer />
        <FloatingWidgets />
        </>
    )
}

export default Layout;
