import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

import {
    ArrowLeft,
    CarFront,
    CalendarDays,
    Clock3,
    BadgeCheck,
    CreditCard,
    Sparkles,
} from 'lucide-react';

export default function Show({ order }) {

    const statusInfo = {
        menunggu_pembayaran: {
            icon: '⚠️',
            title: 'Belum Bayar',
            desc: 'Segera lakukan pembayaran dan upload bukti transfer.',
            class: 'bg-gray-500/10 border-gray-500/20 text-gray-300',
        },

        konfirmasi: {
            icon: '⏳',
            title: 'Menunggu Konfirmasi',
            desc: 'Bukti transfer sedang diperiksa admin.',
            class: 'bg-orange-500/10 border-orange-500/20 text-orange-300',
        },

        pending: {
            icon: '📋',
            title: 'Dalam Antrian',
            desc: 'Mobil kamu sudah masuk ke daftar antrian.',
            class: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300',
        },

        proses: {
            icon: '🚿',
            title: 'Sedang Diproses',
            desc: 'Mobil kamu sedang dicuci oleh tim kami.',
            class: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
        },

        selesai: {
            icon: '✅',
            title: 'Selesai',
            desc: 'Mobil kamu sudah selesai dicuci.',
            class: 'bg-green-500/10 border-green-500/20 text-green-300',
        },
    };

    const currentStatus = statusInfo[order.status];

    const formattedDate = new Date(order.order_date).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const badge = {
        label: currentStatus.title,
        class: currentStatus.class,
    };

    return (
        <AppLayout>

            {/* Header */}
            <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 max-w-3xl mx-auto">

                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
                        Order Detail
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Detail Order
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Pantau status kendaraan dan proses order kamu secara realtime.
                    </p>
                </div>

                <Link
                    href={route('user.dashboard')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] text-gray-300 hover:text-white transition text-sm font-semibold"
                >
                    <ArrowLeft size={16} />
                    Dashboard
                </Link>

            </div>

            {/* Status Alert */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`max-w-3xl mx-auto rounded-3xl border p-5 mb-6 backdrop-blur-xl ${currentStatus.class}`}
            >
                <div className="flex items-start gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl">
                        {currentStatus.icon}
                    </div>

                    <div>
                        <h3 className="font-black text-lg">
                            {currentStatus.title}
                        </h3>

                        <p className="text-sm opacity-80 mt-1">
                            {currentStatus.desc}
                        </p>
                    </div>

                </div>
            </motion.div>

            {/* Main Card */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden mb-6"
            >

                {/* Header Card */}
                <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div className="flex items-center gap-4">

                        <div className="w-16 h-16 rounded-3xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                            <CarFront className="text-blue-400" size={30} />
                        </div>

                        <div>
                            <h3 className="text-2xl font-black text-white">
                                {order.car_name}
                            </h3>

                            <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">
                                {order.plate_number}
                            </p>
                        </div>

                    </div>

                    <span className={`inline-flex items-center justify-center px-4 py-2 rounded-2xl text-xs font-bold border ${badge.class}`}>
                        {badge.label}
                    </span>

                </div>

                {/* Detail */}
                <div className="p-6 space-y-5">

                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div className="flex items-center gap-3 text-gray-400">
                            <CalendarDays size={18} />
                            <span className="text-sm">Tanggal</span>
                        </div>

                        <span className="text-white font-semibold text-sm">
                            {formattedDate}
                        </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div className="flex items-center gap-3 text-gray-400">
                            <Clock3 size={18} />
                            <span className="text-sm">Jam</span>
                        </div>

                        <span className="text-white font-semibold text-sm">
                            {order.order_time.substring(0, 5)} WIB
                        </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div className="flex items-center gap-3 text-gray-400">
                            <BadgeCheck size={18} />
                            <span className="text-sm">Status</span>
                        </div>

                        <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-semibold border ${badge.class}`}>
                            {badge.label}
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-gray-400">
                            <Sparkles size={18} />
                            <span className="text-sm">Dipesan Pada</span>
                        </div>

                        <span className="text-gray-300 text-sm">
                            {new Date(order.created_at).toLocaleString('id-ID')}
                        </span>
                    </div>

                </div>

            </motion.div>

            {/* Payment Card */}
            {order.status === 'menunggu_pembayaran' && !order.payment && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-3xl mx-auto rounded-3xl border border-red-500/20 bg-red-500/10 backdrop-blur-xl p-6"
                >

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                        <div className="flex items-start gap-4">

                            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                                <CreditCard className="text-red-400" size={24} />
                            </div>

                            <div>
                                <h3 className="text-white font-black text-lg mb-1">
                                    Pembayaran Belum Selesai
                                </h3>

                                <p className="text-red-200/70 text-sm">
                                    Upload bukti transfer agar order kamu bisa segera diproses admin.
                                </p>
                            </div>

                        </div>

                        <Link
                            href={route('user.payment.show', order.id)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-black text-sm text-white bg-red-500 hover:bg-red-400 transition"
                        >
                            Upload Bukti
                        </Link>

                    </div>

                </motion.div>
            )}

            {/* Finished */}
            {order.status === 'selesai' && (
                <div className="max-w-3xl mx-auto mt-8 text-center">

                    <Link
                        href={route('user.order.create')}
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl font-black text-sm text-[#0a0f1e] transition"
                        style={{
                            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                        }}
                    >
                        <Sparkles size={18} />
                        Pesan Lagi
                    </Link>

                </div>
            )}

        </AppLayout>
    );
}