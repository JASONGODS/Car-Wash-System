import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AppLayout({ children }) {
    const { auth, flash } = usePage().props;
    const user = auth?.user;
    const [mobileOpen, setMobileOpen] = useState(false);

    const isAdmin = user?.role === 'admin';
    const homeRoute = user
        ? (isAdmin ? route('admin.dashboard') : route('user.dashboard'))
        : route('home');

    const adminLinks = [
        { label: 'Dashboard', route: 'admin.dashboard', match: 'admin.dashboard' },
        { label: 'Kelola Order', route: 'admin.order.index', match: 'admin.order.*' },
        { label: 'Riwayat', route: 'admin.history', match: 'admin.history' },
    ];

    const userLinks = [
        { label: 'Dashboard', route: 'user.dashboard', match: 'user.dashboard' },
        { label: 'Pesan Sekarang', route: 'user.order.create', match: 'user.order.create' },
    ];

    const navLinks = isAdmin ? adminLinks : userLinks;

    return (
        <div className="min-h-screen flex flex-col" style={{ background: '#0a0f1e' }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');
                * { font-family: 'Plus Jakarta Sans', sans-serif; }
                .nav-glass {
                    background: rgba(10,15,30,0.95);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(255,255,255,0.07);
                }
                .nav-link-item {
                    font-size: 12px; font-weight: 600;
                    color: rgba(255,255,255,0.5);
                    padding: 6px 12px; border-radius: 8px;
                    transition: all 0.2s;
                    letter-spacing: 0.02em;
                }
                .nav-link-item:hover { color: #fff; background: rgba(255,255,255,0.06); }
                .nav-link-item.active { color: #fbbf24; background: rgba(245,158,11,0.1); }
                .mobile-link-item {
                    display: block; font-size: 13px; font-weight: 600;
                    color: rgba(255,255,255,0.55);
                    padding: 10px 12px; border-radius: 9px;
                    transition: all 0.2s;
                }
                .mobile-link-item:hover { color: #fff; background: rgba(255,255,255,0.05); }
                .mobile-link-item.active { color: #fbbf24; background: rgba(245,158,11,0.08); }
            `}</style>

            {/* ── NAVBAR ── */}
            <nav className="nav-glass fixed w-full z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between gap-4">

                    {/* Brand */}
                    <Link href={homeRoute} className="flex items-center gap-2.5 flex-shrink-0">
                        <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-black text-[#0a0f1e] text-sm">C</div>
                        <div>
                            <div>
                                <span className="font-black text-white text-sm tracking-tight">Cuci</span>
                                <span className="font-black text-amber-400 text-sm tracking-tight">Mobil</span>
                            </div>
                            <div className="text-[8px] text-gray-500 uppercase tracking-widest leading-none">Premium Car Wash</div>
                        </div>
                    </Link>

                    {/* Desktop Nav Links */}
                    {user && (
                        <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.route}
                                    href={route(link.route)}
                                    className={`nav-link-item ${route().current(link.match) ? 'active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Desktop Right */}
                    <div className="hidden md:flex items-center gap-2.5 flex-shrink-0">
                        {user ? (
                            <>
                                {/* User info chip */}
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03]">
                                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center text-[11px] font-black text-amber-400">
                                        {user.username.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="text-xs font-semibold text-white/75">{user.username}</span>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                        isAdmin
                                            ? 'bg-purple-500/15 text-purple-300 border border-purple-500/25'
                                            : 'bg-blue-500/12 text-blue-300 border border-blue-500/22'
                                    }`}>
                                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                    </span>
                                </div>

                                <div className="w-px h-5 bg-white/[0.08]" />

                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="text-[11px] font-bold text-red-400/70 hover:text-red-400 px-3 py-2 rounded-lg border border-red-500/15 bg-red-500/5 hover:bg-red-500/10 hover:border-red-500/30 transition"
                                >
                                    Logout
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="text-xs font-semibold text-white/60 hover:text-white px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="text-xs font-bold text-[#0a0f1e] px-4 py-2 rounded-xl transition hover:opacity-90"
                                    style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
                                >
                                    Daftar →
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Hamburger — mobile only */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden w-9 h-9 rounded-xl border border-white/10 bg-white/[0.04] flex flex-col items-center justify-center gap-[5px] transition hover:bg-white/[0.08]"
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-4 h-[1.5px] bg-white/60 rounded-full transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
                        <span className={`block w-4 h-[1.5px] bg-white/60 rounded-full transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                        <span className={`block w-4 h-[1.5px] bg-white/60 rounded-full transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="md:hidden overflow-hidden border-t border-white/[0.06]"
                        >
                            <div className="px-4 py-3 flex flex-col gap-1">
                                {user && (
                                    <>
                                        <p className="text-[10px] font-bold text-white/25 uppercase tracking-widest px-3 pt-1 pb-2">Menu</p>
                                        {navLinks.map((link) => (
                                            <Link
                                                key={link.route}
                                                href={route(link.route)}
                                                onClick={() => setMobileOpen(false)}
                                                className={`mobile-link-item ${route().current(link.match) ? 'active' : ''}`}
                                            >
                                                {link.label}
                                            </Link>
                                        ))}
                                    </>
                                )}

                                {/* Mobile user info + logout */}
                                {user ? (
                                    <div className="flex items-center justify-between px-3 pt-3 mt-2 border-t border-white/[0.06]">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-xs font-black text-amber-400">
                                                {user.username.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-white">{user.username}</div>
                                                <div className="text-[10px] text-white/30">
                                                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                                </div>
                                            </div>
                                        </div>
                                        <Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="text-[11px] font-bold text-red-400/70 px-3 py-2 rounded-lg border border-red-500/15 bg-red-500/5"
                                        >
                                            Logout
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-2 pt-3 mt-1 border-t border-white/[0.06]">
                                        <Link
                                            href={route('login')}
                                            onClick={() => setMobileOpen(false)}
                                            className="text-center text-sm font-semibold text-white/60 py-2.5 rounded-xl border border-white/10 bg-white/[0.04]"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            onClick={() => setMobileOpen(false)}
                                            className="text-center text-sm font-bold text-[#0a0f1e] py-2.5 rounded-xl"
                                            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
                                        >
                                            Daftar Sekarang →
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* ── SPACER untuk fixed navbar ── */}
            <div className="h-[60px]" />

            {/* ── FLASH MESSAGES ── */}
            {(flash?.success || flash?.error) && (
                <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-4">
                    <AnimatePresence>
                        {flash?.success && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-green-300 border border-green-500/20 bg-green-500/[0.07] mb-3"
                            >
                                <span className="text-green-400">✓</span>
                                {flash.success}
                            </motion.div>
                        )}
                        {flash?.error && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-red-300 border border-red-500/20 bg-red-500/[0.07]"
                            >
                                <span className="text-red-400">✕</span>
                                {flash.error}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            {/* ── MAIN CONTENT ── */}
            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
                {children}
            </main>
        </div>
    );
}