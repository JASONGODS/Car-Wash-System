import { useForm, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        username: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('postRegister'));
    };

    const getStrength = (val) => {
        if (!val) return null;
        let score = 0;
        if (val.length >= 6) score++;
        if (val.length >= 10) score++;
        if (/[A-Z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;
        const levels = [
            { w: '20%', color: '#ef4444', label: 'Sangat lemah' },
            { w: '40%', color: '#f97316', label: 'Lemah' },
            { w: '60%', color: '#eab308', label: 'Cukup' },
            { w: '80%', color: '#84cc16', label: 'Kuat' },
            { w: '100%', color: '#22c55e', label: 'Sangat kuat' },
        ];
        return levels[Math.min(score - 1, 4)];
    };

    const strength = getStrength(data.password);

    return (
        <div className="bg-[#0a0f1e] min-h-screen flex items-center justify-center px-4 py-8">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');
                * { font-family: 'Plus Jakarta Sans', sans-serif; }
                .tag { background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.3); color: #fbbf24; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; padding: 5px 14px; border-radius: 999px; display: inline-block; margin-bottom: 16px; }
            `}</style>

            <div className="w-full max-w-4xl flex rounded-3xl overflow-hidden shadow-2xl" style={{ minHeight: '520px' }}>

                {/* LEFT PANEL */}
                <div className="hidden md:flex flex-col justify-center flex-1 relative px-12 py-14 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('/images/wash2.jpg')`, opacity: 0.18 }} />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(110deg, rgba(10,15,30,0.97) 0%, rgba(10,15,30,0.82) 50%, rgba(10,15,30,0.55) 100%)' }} />

                    <div className="relative z-10">
                        {/* Brand */}
                        <div className="flex items-center gap-2.5 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-black text-[#0a0f1e] text-sm">C</div>
                            <div>
                                <div>
                                    <span className="font-black text-white text-sm tracking-tight">Cuci</span>
                                    <span className="font-black text-amber-400 text-sm tracking-tight">Mobil</span>
                                </div>
                                <div className="text-[9px] text-gray-500 uppercase tracking-widest font-medium">Premium Car Wash</div>
                            </div>
                        </div>

                        <div className="tag">Daftar Sekarang</div>
                        <h2 className="text-4xl font-black text-white leading-tight tracking-tight mb-4">
                            Buat Akun<br />
                            <span className="text-amber-400 italic">Gratis Hari Ini</span>
                        </h2>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-10">
                            Bergabung bersama 800+ pelanggan yang sudah menikmati layanan cuci mobil premium kami.
                        </p>

                        {/* Steps */}
                        <div className="flex flex-col gap-4">
                            {[
                                { n: '1', title: 'Daftar Akun', desc: 'Buat username & password dalam detik' },
                                { n: '2', title: 'Pilih Layanan', desc: 'Tentukan jadwal & jenis cuci mobil' },
                                { n: '3', title: 'Pantau & Bayar', desc: 'Tracking realtime & pembayaran mudah' },
                            ].map((s) => (
                                <div key={s.n} className="flex items-start gap-3">
                                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-amber-400 flex-shrink-0 mt-0.5"
                                        style={{ border: '1.5px solid rgba(245,158,11,0.45)', background: 'rgba(245,158,11,0.08)' }}>
                                        {s.n}
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-white/85">{s.title}</div>
                                        <div className="text-[11px] text-gray-600 mt-0.5">{s.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL — Form */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-[400px] flex-shrink-0 flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10"
                    style={{ background: 'rgba(255,255,255,0.025)', borderLeft: '1px solid rgba(255,255,255,0.07)' }}
                >
                    <div className="flex items-center gap-2.5 mb-6 md:hidden">
                        <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-black text-[#0a0f1e] text-sm">C</div>
                        <div>
                            <span className="font-black text-white text-sm">Cuci</span>
                            <span className="font-black text-amber-400 text-sm">Mobil</span>
                        </div>
                        <div className="text-[9px] text-gray-500 uppercase tracking-widest font-medium">Premium Car Wash</div>
                    </div>
                    
                    <h3 className="text-2xl font-black text-white mb-1">Buat Akun</h3>
                    <p className="text-gray-500 text-xs mb-6">Daftar untuk mulai pesan cuci mobil</p>

                    <form onSubmit={submit}>
                        {/* Username */}
                        <div className="mb-4">
                            <label className="block text-[11px] text-gray-500 font-semibold uppercase tracking-widest mb-2">Username</label>
                            <input
                                type="text"
                                value={data.username}
                                onChange={(e) => setData('username', e.target.value)}
                                placeholder="Buat username kamu"
                                className={`w-full text-sm text-white placeholder-gray-600 rounded-xl px-4 py-3 outline-none transition
                                    ${errors.username
                                        ? 'border border-red-500/50 bg-red-500/5'
                                        : 'border border-white/10 bg-white/[0.04] focus:border-amber-500/50 focus:bg-amber-500/[0.04]'
                                    }`}
                            />
                            {errors.username && <p className="text-red-400 text-[11px] mt-1.5">{errors.username}</p>}
                        </div>

                        {/* Password */}
                        <div className="mb-4">
                            <label className="block text-[11px] text-gray-500 font-semibold uppercase tracking-widest mb-2">Password</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="Buat password (min. 6 karakter)"
                                className={`w-full text-sm text-white placeholder-gray-600 rounded-xl px-4 py-3 outline-none transition
                                    ${errors.password
                                        ? 'border border-red-500/50 bg-red-500/5'
                                        : 'border border-white/10 bg-white/[0.04] focus:border-amber-500/50 focus:bg-amber-500/[0.04]'
                                    }`}
                            />
                            {/* Password strength bar */}
                            {data.password && (
                                <div className="mt-2">
                                    <div className="h-[3px] rounded-full bg-white/[0.08] overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-300"
                                            style={{ width: strength?.w, background: strength?.color }}
                                        />
                                    </div>
                                    <p className="text-[10px] mt-1" style={{ color: strength?.color }}>{strength?.label}</p>
                                </div>
                            )}
                            {errors.password && <p className="text-red-400 text-[11px] mt-1.5">{errors.password}</p>}
                        </div>

                        {/* Konfirmasi Password */}
                        <div className="mb-5">
                            <label className="block text-[11px] text-gray-500 font-semibold uppercase tracking-widest mb-2">Konfirmasi Password</label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                placeholder="Ulangi password kamu"
                                className={`w-full text-sm text-white placeholder-gray-600 rounded-xl px-4 py-3 outline-none transition
                                    ${data.password_confirmation && data.password !== data.password_confirmation
                                        ? 'border border-red-500/50 bg-red-500/5'
                                        : data.password_confirmation && data.password === data.password_confirmation
                                        ? 'border border-green-500/40 bg-green-500/[0.04]'
                                        : 'border border-white/10 bg-white/[0.04] focus:border-amber-500/50 focus:bg-amber-500/[0.04]'
                                    }`}
                            />
                            {data.password_confirmation && data.password !== data.password_confirmation && (
                                <p className="text-red-400 text-[11px] mt-1.5">Password tidak cocok.</p>
                            )}
                            {data.password_confirmation && data.password === data.password_confirmation && (
                                <p className="text-green-400 text-[11px] mt-1.5">Password cocok.</p>
                            )}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02, translateY: -1 }}
                            whileTap={{ scale: 0.97 }}
                            type="submit"
                            disabled={processing}
                            className="w-full font-extrabold text-sm text-[#0a0f1e] py-3.5 rounded-xl transition disabled:opacity-50 mb-5"
                            style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}
                        >
                            {processing ? 'Mendaftarkan...' : 'Daftar Sekarang →'}
                        </motion.button>

                        <div className="flex items-center gap-3 mb-5">
                            <div className="flex-1 h-px bg-white/[0.07]" />
                            <span className="text-[11px] text-gray-600">atau</span>
                            <div className="flex-1 h-px bg-white/[0.07]" />
                        </div>

                        <p className="text-center text-gray-500 text-xs">
                            Sudah punya akun?{' '}
                            <Link href={route('login')} className="text-amber-400 hover:text-amber-300 font-semibold transition">
                                Masuk di sini
                            </Link>
                        </p>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}