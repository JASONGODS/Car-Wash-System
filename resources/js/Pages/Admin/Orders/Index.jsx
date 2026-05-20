import AppLayout from '@/Layouts/AppLayout';
import { Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';

import {
    ClipboardList,
    Pencil,
    Trash2,
    Plus
} from 'lucide-react';

export default function Index({ orders }) {
    const { delete: destroy } = useForm();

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
        return badges[status] || { label: status, class: 'bg-gray-500/10 text-gray-300 border border-gray-500/20' };
    };

    const handleDelete = (id) => {
        if (confirm('Yakin ingin menghapus order ini?')) {
            destroy(route('admin.order.destroy', id));
        }
    };

    return (
        <AppLayout>
            <div className="mb-5 flex flex-col md:flex-row md:items-center md:justify-between max-w-6xl mx-auto gap-5">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                        Order Management
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Kelola Order Aktif
                    </h2>

                    <p className="text-gray-500 text-sm mt-2 max-w-md">
                        Pantau dan kelola seluruh order pelanggan yang masih berjalan secara realtime.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="px-4 py-3 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                            Total Order
                        </p>

                        <p className="text-white font-black text-lg">
                            {orders.data.length}
                        </p>
                    </div>
                    
                </div>
            </div>

            <div className='flex flex-col md:flex-row md:items-center md:justify-end gap-5 max-w-6xl mx-auto'>
                <Link href={route('admin.order.create')} className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#0a0f1e] px-5 py-3 mb-5 rounded-2xl text-sm font-bold transition">
                    <Plus size={20} />
                    Buat Pesanan
                </Link>
            </div>

            {orders.data.length > 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-x-auto max-w-6xl mx-auto">
                    
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">ID</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Tgl & Jam</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Pelanggan</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Mobil</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Status</th>
                                <th className="text-left text-gray-500 uppercase tracking-wider text-[11px] font-semibold px-6 py-4">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.data.map(order => {
                                const badge = getStatusBadge(order.status);
                                return (
                                    <tr
                                        key={order.id}
                                        className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition duration-200"
                                    >
                                        <td className="px-6 py-4 text-gray-500 font-mono text-xs">#{order.id}</td>
                                        <td className="px-6 py-4 text-white">
                                            {new Date(order.order_date).toLocaleDateString('id-ID')} <br/>
                                            <span className="text-xs text-gray-400">{order.order_time}</span>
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
                                            <span className="text-xs text-gray-400 uppercase">{order.plate_number}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold ${badge.class}`}>
                                                {badge.label}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Link href={route('admin.order.edit', order.id)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/20 text-amber-300 text-xs font-semibold transition">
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
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-16 text-center w-full max-w-6xl mx-auto">
                    <div className="flex flex-col items-center">
                        <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-5">
                            <ClipboardList className="text-gray-500" size={32} />
                        </div>

                        <h3 className="text-white font-bold text-lg mb-2">
                            Belum Ada Order Aktif
                        </h3>

                        <p className="text-gray-500 text-sm max-w-sm">
                            Saat ini belum ada pelanggan yang melakukan order aktif.
                        </p>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
