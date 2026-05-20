import AppLayout from '@/Layouts/AppLayout';
import { Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Clock3,
    CarFront,
    CheckCircle2,
    Pencil,
    Trash2,
} from 'lucide-react';

export default function Dashboard({ totalPending, totalProses, totalSelesai, todayOrders }) {
    
    const { delete: destroy } = useForm();
    const getStatusBadge = (status) => {
        const badges = {
            'menunggu_pembayaran': { label: 'Belum Bayar', class: 'bg-gray-800 text-gray-300 border border-gray-600' },
            'konfirmasi': { label: 'Konfirmasi', class: 'bg-orange-900 text-orange-300 border border-orange-700' },
            'pending': { label: 'Pending', class: 'bg-yellow-900 text-yellow-300 border border-yellow-700' },
            'proses': { label: 'Proses', class: 'bg-blue-900 text-blue-300 border border-blue-700' },
            'selesai': { label: 'Selesai', class: 'bg-green-900 text-green-300 border border-green-700' },
        };
        return badges[status] || { label: status, class: 'bg-gray-800 text-gray-300' };
    };

    const handleDelete = (id) => {
        if (confirm('Yakin ingin menghapus order ini?')) {
            destroy(route('admin.order.destroy', id));
        }
    };

    return (
        <AppLayout>
            <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between max-w-6xl mx-auto gap-5">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                        Dashboard Admin
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Control Center
                    </h2>

                    <p className="text-gray-500 text-sm mt-2 max-w-md">
                        Pantau seluruh aktivitas antrian, status kendaraan, dan operasional car wash realtime.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="px-4 py-3 rounded-2xl border border-white/10 bg-white/[0.03]">
                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                            Hari Ini
                        </p>
                        <p className="text-white font-bold text-sm">
                            {new Date().toLocaleDateString('id-ID', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                            })}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-6xl mx-auto">

                {/* Pending */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10 flex items-start justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-3">
                                Menunggu / Pending
                            </p>

                            <h3 className="text-4xl font-black text-white">
                                {totalPending}
                            </h3>

                            <p className="text-yellow-400 text-xs mt-3 font-semibold">
                                Order belum diproses
                            </p>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                            <Clock3 className="text-yellow-400" size={24} />
                        </div>
                    </div>
                </motion.div>
                            
                {/* Proses */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10 flex items-start justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-3">
                                Sedang Diproses
                            </p>

                            <h3 className="text-4xl font-black text-white">
                                {totalProses}
                            </h3>

                            <p className="text-blue-400 text-xs mt-3 font-semibold">
                                Kendaraan sedang dicuci
                            </p>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                            <CarFront className="text-blue-400" size={24} />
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
                                Selesai Hari Ini
                            </p>

                            <h3 className="text-4xl font-black text-white">
                                {totalSelesai}
                            </h3>

                            <p className="text-green-400 text-xs mt-3 font-semibold">
                                Order telah selesai
                            </p>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                            <CheckCircle2 className="text-green-400" size={24} />
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="mb-8 max-w-6xl mx-auto">
                <h3 className="text-lg font-semibold text-white mb-4">Semua Antrian Hari Ini</h3>
                {todayOrders?.data?.length > 0 ? (
                    <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-x-auto">

                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/[0.02]">
                                    <th className="text-left text-gray-400 font-semibold px-6 py-4">Jam</th>
                                    <th className="text-left text-gray-400 font-semibold px-6 py-4">Pelanggan</th>
                                    <th className="text-left text-gray-400 font-semibold px-6 py-4">Mobil (Plat)</th>
                                    <th className="text-left text-gray-400 font-semibold px-6 py-4">Status</th>
                                    <th className="text-left text-gray-400 font-semibold px-6 py-4">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {todayOrders.data.map(order => {
                                    const badge = getStatusBadge(order.status);
                                    return (
                                        <tr
                                            key={order.id}
                                            className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition duration-200"
                                        >
                                            <td className="px-6 py-4 text-white font-medium">{order.order_time}</td>
                                            <td className="px-6 py-4 text-white"><span>{order.user?.username}</span> <br></br>
                                            {order.created_by_admin == 1 && (
                                                <span className="inline-flex items-center mt-2 px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] font-bold">
                                                    Dibuat Admin (Offline)
                                                </span>
                                            )}</td>
                                            <td className="px-6 py-4 text-white">
                                                {order.car_name} <br />
                                                <span className="text-xs text-gray-500 uppercase">{order.plate_number}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2 py-1 rounded-lg text-[11px] font-semibold ${badge.class}`}>
                                                    {badge.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Link href={route('admin.order.edit', order.id)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/20 text-amber-400 text-xs font-semibold transition">
                                                        <Pencil size={14} />
                                                        Edit
                                                    </Link>

                                                    <button onClick={() => handleDelete(order.id)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 text-red-300 text-xs font-semibold transition">
                                                        <Trash2 size={13} />
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </motion.div>
                ) : (
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
                        <p className="text-gray-400">Tidak ada antrian hari ini.</p>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
