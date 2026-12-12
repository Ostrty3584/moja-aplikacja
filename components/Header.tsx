"use client";

import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import Auth from "./Auth";

export default function Header() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => setUser(data.user));

        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);

            if (session?.user) {
                dialogRef.current?.close();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });

        return () => data.subscription.unsubscribe();
    }, []);

    function openAuth() {
        dialogRef.current?.showModal();
    }

    async function logout() {
        await supabase.auth.signOut();
        setUser(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <>
            <header className="site-header">
                <a className="brand-lockup" href="#top" aria-label="NOVA DETAIL, strona główna">
                    <span className="brand-mark">ND</span>
                    <span>
                        <strong>NOVA DETAIL</strong>
                        <small>CAR CARE &amp; DETAILING</small>
                    </span>
                </a>

                <nav className="header-actions" aria-label="Nawigacja klienta">
                    {user ? (
                        <>
                            <span className="header-account">{user.email}</span>
                            <a className="header-account-button" href="/konto">Moje wizyty</a>
                            <a className="header-account-button" href="/admin">Panel</a>
                            <button type="button" className="header-account-button" onClick={logout}>Wyloguj</button>
                        </>
                    ) : (
                        <>
                            <a className="header-status-link" href="/status">Status wizyty</a>
                            <button type="button" className="header-login-button" onClick={openAuth}>Zaloguj się</button>
                            <button type="button" className="header-register-button" onClick={openAuth}>Zarejestruj się</button>
                        </>
                    )}
                </nav>
            </header>

            <dialog ref={dialogRef} className="client-auth-dialog" aria-labelledby="client-auth-title">
                <Auth />
            </dialog>
        </>
    );
}