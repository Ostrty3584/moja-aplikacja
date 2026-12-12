"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import ChangePassword from "./ChangePassword";

export default function Auth() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [user, setUser] = useState<User | null>(null);
    const [message, setMessage] = useState("");

    // =========================
    // SPRAWDZANIE SESJI
    // =========================

    useEffect(() => {
        async function getUser() {
            try {
                const {
                    data: { user },
                    error,
                } = await supabase.auth.getUser();

                if (error) {
                    if (
                        error.name !==
                        "AuthSessionMissingError"
                    ) {
                        console.warn(
                            "Problem z sesją:",
                            error.message
                        );
                    }

                    setUser(null);
                    return;
                }

                setUser(user);
            } catch {
                setUser(null);
            }
        }

        getUser();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setUser(
                    session?.user ?? null
                );
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    // =========================
    // REJESTRACJA
    // =========================

    async function register() {
        setMessage("");

        const normalizedEmail =
            email.trim();

        if (
            !normalizedEmail ||
            password.length < 6
        ) {
            setMessage(
                "Podaj e-mail i hasło mające minimum 6 znaków."
            );
            return;
        }

        const { error } =
            await supabase.auth.signUp({
                email: normalizedEmail,
                password,
            });

        if (error) {
            if (
                error.message
                    .toLowerCase()
                    .includes(
                        "already registered"
                    )
            ) {
                setMessage(
                    "Ten e-mail jest już zarejestrowany. Spróbuj się zalogować."
                );
                return;
            }

            setMessage(
                `Nie udało się utworzyć konta: ${error.message}`
            );
            return;
        }

        setMessage(
            "Konto zostało utworzone."
        );

        setPassword("");
    }

    // =========================
    // LOGOWANIE
    // =========================

    async function login() {
        setMessage("");

        const normalizedEmail =
            email.trim();

        if (
            !normalizedEmail ||
            password.length < 6
        ) {
            setMessage(
                "Podaj poprawny e-mail i hasło o długości co najmniej 6 znaków."
            );
            return;
        }

        const { data, error } =
            await supabase.auth.signInWithPassword({
                email: normalizedEmail,
                password,
            });

        if (error) {
            if (
                error.message
                    .toLowerCase()
                    .includes(
                        "invalid login credentials"
                    )
            ) {
                setMessage(
                    "Nieprawidłowy e-mail lub hasło."
                );
                return;
            }

            setMessage(
                `Nie udało się zalogować: ${error.message}`
            );
            return;
        }

        setUser(data.user);

        setMessage("");

        setPassword("");
    }

    // =========================
    // WYLOGOWANIE
    // =========================

    function closeDialog() {
        const dialog = document.activeElement?.closest("dialog") as HTMLDialogElement | null;
        dialog?.close();
    }

    async function resetPassword() {
        setMessage("");

        const normalizedEmail = email.trim();

        if (!normalizedEmail) {
            setMessage("Podaj e-mail, na który chcesz otrzymać link resetujący.");
            return;
        }

        const redirectUrl = `${window.location.origin}/`; 

        const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
            redirectTo: redirectUrl,
        });

        if (error) {
            setMessage(`Nie udało się wysłać linku resetującego: ${error.message}`);
            return;
        }

        setMessage("Link do ustawienia nowego hasła został wysłany na podany e-mail.");
    }

    async function logout() {
        const { error } =
            await supabase.auth.signOut();

        if (error) {
            setMessage(
                "Nie udało się wylogować."
            );
            return;
        }

        setUser(null);
        setEmail("");
        setPassword("");
        setMessage("");
    }

    // =========================
    // ZALOGOWANY UŻYTKOWNIK
    // =========================

    if (user) {
        return (
            <section className="auth-panel auth-modal-panel">
                <button type="button" className="auth-modal-close" onClick={closeDialog} aria-label="Zamknij">×</button>
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">Panel klienta</span>
                        <h2>Twoje konto</h2>
                    </div>
                </div>

                <p className="auth-account-email">
                    Zalogowany jako: <strong>{user.email}</strong>
                </p>

                <div className="auth-account-actions">
                    <ChangePassword />
                    <button
                        type="button"
                        onClick={logout}
                    >
                        Wyloguj się
                    </button>
                </div>

                {message && (
                    <p role="status">{message}</p>
                )}
            </section>
        );
    }

    // =========================
    // LOGOWANIE / REJESTRACJA
    // =========================

    return (
        <section className="auth-panel auth-modal-panel">
            <button type="button" className="auth-modal-close" onClick={closeDialog} aria-label="Zamknij">×</button>
            <div className="section-heading">
                <div>
                    <span className="eyebrow">Panel klienta</span>
                    <h2>Twoje konto</h2>
                </div>
            </div>

            <form
                className="auth-modal-form"
                onSubmit={(event: FormEvent<HTMLFormElement>) => {
                    event.preventDefault();
                    void login();
                }}
            >
                <input
                    type="email"
                    autoComplete="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) =>
                        setEmail(
                            e.target.value
                        )
                    }
                />

                <input
                    type="password"
                    autoComplete="current-password"
                    placeholder="Hasło"
                    value={password}
                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }
                />

                {message && (
                    <p>{message}</p>
                )}

                <button
                    type="button"
                    className="auth-forgot-password"
                    onClick={resetPassword}
                >
                    Nie pamiętam hasła
                </button>

                <button
                    type="button"
                    onClick={register}
                >
                    Zarejestruj się
                </button>

                <button
                    type="submit"
                >
                    Zaloguj się
                </button>
            </form>
        </section>
    );
}