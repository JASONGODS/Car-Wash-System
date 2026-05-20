import AppLayout from '@/Layouts/AppLayout';
import { useForm, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

import {
    ArrowLeft,
    Upload,
    CreditCard,
    BadgeCheck,
    FileImage,
    ShieldCheck,
} from 'lucide-react';

export default function Show({ order }) {
    const { data, setData, post, processing, errors } = useForm({
        payment_proof: null,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('user.payment.upload', order.id), {
            forceFormData: true,
        });
    };

    return (
        <AppLayout>

            {/* Header */}
            <div className="mb-5 flex flex-col md:flex-row md:items-center md:justify-between max-w-5xl mx-auto gap-5">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-2">
                        Payment Upload
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Upload Bukti Pembayaran
                    </h2>

                    <p className="text-gray-500 text-sm mt-2 max-w-md">
                        Upload bukti transfer untuk mengonfirmasi pembayaran order kamu.
                    </p>
                </div>

                <Link
                    href={route('user.dashboard')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] text-gray-300 hover:text-white transition text-sm font-semibold"
                >
                    <ArrowLeft size={16} />
                    Kembali
                </Link>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">

                {/* Left Card */}
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8 relative overflow-hidden"
                >

                    <div className="absolute top-0 right-0 w-56 h-56 bg-blue-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10">

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                                <CreditCard className="text-blue-400" size={24} />
                            </div>

                            <div>
                                <h3 className="text-xl font-black text-white">
                                    Informasi Rekening
                                </h3>

                                <p className="text-sm text-gray-500">
                                    Gunakan rekening berikut untuk pembayaran.
                                </p>
                            </div>
                        </div>

                        {/* Rekening */}
                        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center mb-6">
                            <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-2">
                                Transfer Ke Rekening
                            </p>

                            <h3 className="text-4xl font-black text-white tracking-wide mb-2">
                                BCA
                            </h3>

                            <p className="text-3xl font-black text-blue-400 font-mono tracking-widest">
                                1234567890
                            </p>

                            <p className="text-gray-500 text-sm mt-3">
                                a/n Admin CuciMobil
                            </p>
                        </div>

                        {/* Info */}
                        <div className="space-y-3">
                            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                                <ShieldCheck className="text-green-400 mt-0.5" size={18} />

                                <p className="text-sm text-gray-400">
                                    Pastikan nama pengirim sesuai dengan akun yang digunakan.
                                </p>
                            </div>

                            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                                <FileImage className="text-amber-400 mt-0.5" size={18} />

                                <p className="text-sm text-gray-400">
                                    Format file yang didukung: JPG, PNG, dan PDF.
                                </p>
                            </div>

                            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                                <BadgeCheck className="text-blue-400 mt-0.5" size={18} />

                                <p className="text-sm text-gray-400">
                                    Order akan diproses setelah admin mengonfirmasi pembayaran.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Card */}
                <motion.div
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8 relative overflow-hidden"
                >

                    <div className="absolute bottom-0 left-0 w-56 h-56 bg-indigo-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10">

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                                <Upload className="text-indigo-400" size={24} />
                            </div>

                            <div>
                                <h3 className="text-xl font-black text-white">
                                    Upload Bukti
                                </h3>

                                <p className="text-sm text-gray-500">
                                    Order #{order.id} • {order.car_name}
                                </p>
                            </div>
                        </div>

                        <form onSubmit={submit} className="space-y-6">

                            {/* File Upload */}
                            <div>
                                <label className="block text-[11px] uppercase tracking-widest font-semibold text-gray-300 mb-2">
                                    Pilih File Bukti Transfer
                                </label>

                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/jpg,application/pdf"
                                    onChange={(e) =>
                                        setData(
                                            'payment_proof',
                                            e.target.files[0]
                                        )
                                    }
                                    className={`w-full bg-gray-800 border ${
                                        errors.payment_proof
                                            ? 'border-red-500'
                                            : 'border-gray-700'
                                    } text-gray-300 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition
                                    file:mr-4 file:py-2.5 file:px-4
                                    file:rounded-xl file:border-0
                                    file:text-sm file:font-semibold
                                    file:bg-blue-500/10 file:text-blue-400
                                    hover:file:bg-blue-500/20`}
                                />

                                {errors.payment_proof && (
                                    <p className="text-red-400 text-xs mt-2">
                                        {errors.payment_proof}
                                    </p>
                                )}
                            </div>

                            {/* Order Info */}
                            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Kendaraan
                                    </span>

                                    <span className="text-white font-medium">
                                        {order.car_name}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Plat Nomor
                                    </span>

                                    <span className="text-white font-medium uppercase">
                                        {order.plate_number}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Jadwal
                                    </span>

                                    <span className="text-white font-medium">
                                        {new Date(order.order_date).toLocaleDateString('id-ID')} • {order.order_time}
                                    </span>
                                </div>
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full inline-flex items-center justify-center gap-2 font-black text-sm text-[#0a0f1e] py-3.5 rounded-2xl transition disabled:opacity-50"
                                style={{
                                    background:
                                        'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                                }}
                            >
                                <BadgeCheck size={18} />
                                {processing
                                    ? 'Mengupload...'
                                    : 'Upload & Konfirmasi'}
                            </button>

                        </form>
                    </div>
                </motion.div>
            </div>
        </AppLayout>
    );
}