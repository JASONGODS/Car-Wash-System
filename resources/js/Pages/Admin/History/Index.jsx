import AppLayout from '@/Layouts/AppLayout';
import { motion } from 'framer-motion';

import {
    History,
    CalendarDays,
    RotateCcw,
    CheckCircle2,
} from 'lucide-react';

export default function Index({ orders, dateFilter }) {
    return (
        <AppLayout>
            <div className="mb-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 max-w-6xl mx-auto">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                        Transaction History
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Riwayat Transaksi
                    </h2>

                    <p className="text-gray-500 text-sm mt-2 max-w-md">
                        Lihat seluruh riwayat transaksi pelanggan yang telah selesai diproses.
                    </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-3 w-full xl:w-auto">
                    <form method="GET" action={route('admin.history')} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <input
                            type="date"
                            name="date"
                            defaultValue={dateFilter}
                            className="bg-white/[0.03] border border-white/10 text-white rounded-2xl text-sm px-4 py-3 w-full md:w-auto focus:ring-0 focus:border-amber-500/30"
                        />
                        <button type="submit" className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#0a0f1e] px-5 py-3 rounded-2xl text-sm font-bold transition">
                            <CalendarDays size={16} />
                            Filter
                        </button>
                        <a href={route('admin.history')} className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-5 py-3 rounded-2xl text-sm font-medium transition">
                            <RotateCcw size={16} />
                            Reset
                        </a>
                    </form>
                </div>
            </div>

            {orders.data.length > 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-x-auto max-w-6xl mx-auto"
                >
                    <table className="w-full min-w-[850px] text-sm">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">ID</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Tgl Selesai</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Pelanggan</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Mobil</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.data.map(order => (
                                <tr
                                    key={order.id}
                                    className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition duration-200"
                                >
                                    <td className="px-6 py-4 text-gray-500 text-xs font-mono">#{order.id}</td>
                                    <td className="px-6 py-4 text-white">
                                        {new Date(order.updated_at).toLocaleDateString('id-ID')} <br/>
                                        <span className="text-xs text-gray-500">{new Date(order.updated_at).toLocaleTimeString('id-ID')}</span>
                                    </td>
                                    <td className="px-6 py-4 text-white">
                                        <span>{order.user?.username}</span> <br></br>
                                        {order.created_by_admin == 1 && (
                                            <span className="inline-flex items-center mt-2 px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] font-bold">
                                                Dibuat Admin (Offline)
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-white">
                                        {order.car_name} <br/>
                                        <span className="text-xs text-gray-500 uppercase">{order.plate_number}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-green-500/10 text-green-300 border border-green-500/20 font-semibold">
                                            <CheckCircle2 size={14} />
                                            Selesai
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            ) : (
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-16 text-center max-w-6xl mx-auto">
                    <div className="flex flex-col items-center">
                        <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-5">
                            <History className="text-gray-500" size={32} />
                        </div>

                        <h3 className="text-white font-bold text-lg mb-2">
                            Riwayat Tidak Ditemukan
                        </h3>
                        
                        <p className="text-gray-500 text-sm max-w-sm">
                            Tidak ada transaksi selesai pada tanggal yang dipilih.
                        </p>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
