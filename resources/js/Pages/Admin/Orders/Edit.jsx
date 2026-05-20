import AppLayout from '@/Layouts/AppLayout';
import { useForm, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

import {
    ArrowLeft,
    FileCheck2,
    User2,
    Car,
    Pencil,
    CalendarDays,
    BadgeCheck,
    CreditCard,
    FileText,
    ImageIcon,
} from 'lucide-react';


export default function Edit({ order }) {
    const { data, setData, put, processing, errors } = useForm({
        status: order.status,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.order.update', order.id));
    };

    return (
        <AppLayout>
            <div className="mb-5 flex flex-col md:flex-row md:items-center md:justify-between max-w-3xl mx-auto gap-5">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-2">
                        Edit Order
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Edit Order #{order.id}
                    </h2>

                    <p className="text-gray-500 text-sm mt-2 max-w-md">
                        Kelola dan ubah status order pelanggan secara realtime.
                    </p>
                </div>

                <Link
                    href={route('admin.order.index')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] text-gray-300 hover:text-white transition text-sm font-semibold"
                >
                    <ArrowLeft size={16} />
                    Kembali
                </Link>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                            <FileCheck2 className="text-amber-400" size={22} />
                        </div>

                        <div>
                            <h3 className="text-xl font-black text-white">
                                Informasi Order
                            </h3>

                            <p className="text-sm text-gray-500">
                                Detail lengkap order pelanggan.
                            </p>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-white/5 pb-4">
                            <span className="font-medium text-gray-400 tracking-widest flex items-center gap-2 text-sm"> <User2 size={16} /> Pelanggan</span>
                            <span className="text-white font-medium">{order.user?.username}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-800 pb-3">
                            <span className="font-medium text-gray-400 tracking-widest flex items-center gap-2 text-sm"> <Car size={16} /> Mobil</span>
                            <span className="text-white font-medium">{order.car_name}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-800 pb-3">
                            <span className="font-medium text-gray-400 tracking-widest flex items-center gap-2 text-sm"> <Pencil size={16} /> Plat Nomor</span>
                            <span className="text-white font-medium uppercase">{order.plate_number}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-800 pb-3">
                            <span className="font-medium text-gray-400 tracking-widest flex items-center gap-2 text-sm"> <CalendarDays size={16} /> Jadwal</span>
                            <span className="text-white font-medium">
                                {new Date(order.order_date).toLocaleDateString('id-ID', {
                                    weekday: 'long',
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                                {' | '}
                                {order.order_time.slice(0, 5)} WIB
                            </span>
                        </div>
                        <div className="flex justify-between border-b border-gray-800 pb-3">
                            <span className="font-medium text-gray-400 tracking-widest flex items-center gap-2 text-sm"> <BadgeCheck size={16} /> Status Saat Ini</span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">{order.status}</span>
                        </div>
                    </div>

                    <form onSubmit={submit} className="mt-6">
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300 mb-2">Ubah Status</label>
                            <select
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition"
                            >
                                <option value="menunggu_pembayaran">Menunggu Pembayaran</option>
                                <option value="konfirmasi">Konfirmasi (Cek Bukti Transfer)</option>
                                <option value="pending">Pending (Dalam Antrian)</option>
                                <option value="proses">Proses (Sedang Dicuci)</option>
                                <option value="selesai">Selesai</option>
                            </select>
                            {errors.status && <p className="text-red-400 text-xs mt-1">{errors.status}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full inline-flex items-center justify-center gap-2 font-black text-sm text-[#0a0f1e] py-3.5 rounded-2xl transition disabled:opacity-50"
                            style={{
                                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
                            }}
                        >
                            <BadgeCheck size={18} />
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                    </form>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8">
                            
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                            <CreditCard className="text-green-400" size={22} />
                        </div>

                        <div>
                            <h3 className="text-xl font-black text-white">
                                Bukti Pembayaran
                            </h3>

                            <p className="text-sm text-gray-500">
                                Verifikasi pembayaran pelanggan.
                            </p>
                        </div>
                    </div>
                    
                    {order.payment ? (
                        <div className="space-y-4">
                            <div className="bg-gray-800 rounded-xl p-4 flex items-center justify-between border border-gray-700">
                                <span className="text-sm text-gray-300">Status Pembayaran</span>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-300 text-xs rounded-full font-semibold">Sudah Upload Bukti</span>
                            </div>

                            <div className="border border-gray-700 rounded-xl overflow-hidden bg-gray-800">
                                {order.payment && order.payment.payment_proof && order.payment.payment_proof.endsWith('.pdf') ? (
                                    <div className="p-6 text-center">
                                        <p className="text-gray-400 mb-3">Bukti berupa dokumen PDF</p>
                                        <a href={`/storage/${order.payment.payment_proof}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#0a0f1e] px-5 py-3 rounded-2xl text-sm font-bold transition">
                                            <FileText size={16} />
                                            Buka Dokumen PDF
                                        </a>
                                    </div>
                                ) : (
                                    <img src={`/storage/${order.payment.payment_proof}`} alt="Bukti Transfer" className="w-full h-auto object-contain max-h-[400px]" />
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white/[0.02] border border-white/10 border-dashed rounded-3xl p-10 text-center">
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-5">
                                    <ImageIcon className="text-gray-500" size={32} />
                                </div>

                                <h3 className="text-white font-bold text-lg mb-2">
                                    Belum Ada Bukti Pembayaran
                                </h3>

                                <p className="text-gray-500 text-sm max-w-sm">
                                    Pelanggan belum mengupload bukti pembayaran untuk order ini.
                                </p>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </AppLayout>
    );
}
