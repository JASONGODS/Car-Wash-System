import AppLayout from '@/Layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';

import {
    CarFront,
    Clock3,
    CheckCircle2,
    Plus,
    ArrowRight,
} from 'lucide-react';

export default function Dashboard({ myOrders, allOrders, nowFormatted }) {
    const { auth } = usePage().props;

    const getStatusBadge = (status) => {
        const badges = {
            menunggu_pembayaran: {
                label: 'Belum Bayar',
                class: 'bg-gray-500/10 text-gray-300 border border-gray-500/20'
            },

            konfirmasi: {
                label: 'Konfirmasi',
                class: 'bg-orange-500/10 text-orange-300 border border-orange-500/20'
            },

            pending: {
                label: 'Pending',
                class: 'bg-yellow-500/10 text-yellow-300 border border-yellow-500/20'
            },

            proses: {
                label: 'Proses',
                class: 'bg-blue-500/10 text-blue-300 border border-blue-500/20'
            },

            selesai: {
                label: 'Selesai',
                class: 'bg-green-500/10 text-green-300 border border-green-500/20'
            },
        };

        return badges[status] || {
            label: status,
            class: 'bg-gray-500/10 text-gray-300 border border-gray-500/20'
        };
    };

    return (
        <AppLayout>

            {/* HEADER */}
            <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between max-w-6xl mx-auto gap-5">

                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                        Dashboard Pelanggan
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Antrian Cuci Mobil
                    </h2>

                    <p className="text-gray-500 text-sm mt-2 max-w-md">
                        Pantau status kendaraan dan lihat perkembangan antrian secara realtime.
                    </p>
                </div>

                <div className="flex items-center gap-3">

                    <div className="px-4 py-3 rounded-2xl border border-white/10 bg-white/[0.03]">
                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                            Hari Ini
                        </p>

                        <p className="text-white font-bold text-sm">
                            {nowFormatted}
                        </p>
                    </div>

                    <Link
                        href={route('user.order.create')}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-[#0a0f1e] font-bold text-sm transition shadow-lg shadow-amber-500/20"
                    >
                        <Plus size={18} />
                        Pesan
                    </Link>
                </div>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-6xl mx-auto">

                {/* Order Saya */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10 flex items-start justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-3">
                                Order Saya
                            </p>

                            <h3 className="text-4xl font-black text-white">
                                {myOrders.data.length}
                            </h3>

                            <p className="text-amber-400 text-xs mt-3 font-semibold">
                                Total kendaraan kamu
                            </p>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                            <CarFront className="text-amber-400" size={24} />
                        </div>
                    </div>
                </motion.div>

                {/* Antrian Hari Ini */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10 flex items-start justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-3">
                                Total Antrian
                            </p>

                            <h3 className="text-4xl font-black text-white">
                                {allOrders.data.length}
                            </h3>

                            <p className="text-blue-400 text-xs mt-3 font-semibold">
                                Kendaraan hari ini
                            </p>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                            <Clock3 className="text-blue-400" size={24} />
                        </div>
                    </div>
                </motion.div>

                {/* Selesai */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10 flex items-start justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-3">
                                Status Sistem
                            </p>

                            <h3 className="text-2xl font-black text-white">
                                Online
                            </h3>

                            <p className="text-green-400 text-xs mt-3 font-semibold">
                                Layanan berjalan normal
                            </p>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                            <CheckCircle2 className="text-green-400" size={24} />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* ORDER SAYA */}
            {myOrders.data.length > 0 && (
                <div className="mb-10 max-w-6xl mx-auto">

                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h3 className="text-xl font-bold text-white">
                                Order Saya
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Pantau status kendaraan milik kamu
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4">

                        {myOrders.data.map(order => {
                            const badge = getStatusBadge(order.status);

                            return (
                                <motion.div
                                    key={order.id}
                                    whileHover={{ y: -2 }}
                                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h4 className="text-lg font-bold text-white">
                                                    {order.car_name}
                                                </h4>

                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold ${badge.class}`}>
                                                    {badge.label}
                                                </span>
                                            </div>

                                            <p className="text-sm text-gray-400 uppercase">
                                                {order.plate_number}
                                            </p>

                                            <p className="text-xs text-gray-500 mt-2">
                                                {new Date(order.order_date).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })} • {order.order_time.slice(0, 5)} WIB
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3">

                                            {order.status === 'menunggu_pembayaran' && !order.payment && (
                                                <Link
                                                    href={route('user.payment.show', order.id)}
                                                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 text-red-300 text-sm font-semibold transition"
                                                >
                                                    Upload Bukti
                                                </Link>
                                            )}

                                            <Link
                                                href={route('user.order.show', order.id)}
                                                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/20 text-amber-300 text-sm font-semibold transition"
                                            >
                                                Detail
                                                <ArrowRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ANTRIAN */}
            <div className="max-w-6xl mx-auto">

                <div className="mb-5">
                    <h3 className="text-xl font-bold text-white">
                        Antrian Hari Ini
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Seluruh kendaraan yang sedang berada dalam antrian.
                    </p>
                </div>

                {allOrders.data.length > 0 ? (

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-x-auto"
                    >

                        <table className="w-full text-sm">

                            <thead>
                                <tr className="border-b border-white/5 bg-white/[0.02]">
                                    <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">
                                        Jam
                                    </th>

                                    <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">
                                        Mobil
                                    </th>

                                    <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">
                                        Plat
                                    </th>

                                    <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {allOrders.data.map(order => {
                                    const badge = getStatusBadge(order.status);
                                    const isMine = order.user_id === auth.user.id;

                                    return (
                                        <tr
                                            key={order.id}
                                            className={`border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition duration-200 ${
                                                isMine ? 'bg-amber-500/[0.03]' : ''
                                            }`}
                                        >
                                            <td className="px-6 py-4 text-white font-medium">
                                                {order.order_time}
                                            </td>

                                            <td className="px-6 py-4 text-white">
                                                <div className="flex items-center gap-2">

                                                    <span>
                                                        {order.car_name}
                                                    </span>

                                                    {isMine && (
                                                        <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                                            Saya
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-gray-300 uppercase">
                                                {order.plate_number}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold ${badge.class}`}>
                                                    {badge.label}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}

                            </tbody>
                        </table>
                    </motion.div>

                ) : (

                    <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-16 text-center">

                        <div className="flex flex-col items-center">

                            <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-5">
                                <CarFront className="text-gray-500" size={32} />
                            </div>

                            <h3 className="text-white font-bold text-lg mb-2">
                                Belum Ada Antrian
                            </h3>

                            <p className="text-gray-500 text-sm max-w-sm">
                                Saat ini belum ada kendaraan yang masuk ke dalam antrian hari ini.
                            </p>

                            <Link
                                href={route('user.order.create')}
                                className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-[#0a0f1e] font-bold text-sm transition"
                            >
                                <Plus size={18} />
                                Pesan Sekarang
                            </Link>
                        </div>
                    </div>

                )}
            </div>

        </AppLayout>
    );
}