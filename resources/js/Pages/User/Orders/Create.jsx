import AppLayout from '@/Layouts/AppLayout';
import { useForm, Link } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    Car,
    BadgeCheck,
    Sparkles,
    ChevronDown,
} from 'lucide-react';

const TIME_SLOTS = [
    '09:00','09:30','10:00','10:30','11:00','11:30',
    '12:00','12:30','13:00','13:30','14:00','14:30',
    '15:00','15:30','16:00','16:30','17:00','17:30','18:00',
];

export function TimePicker({ value, onChange, error, selectedDate }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    const isDisabled = (time) => {
        if (!selectedDate) return false;
        const today = new Date().toISOString().split('T')[0];
        if (selectedDate !== today) return false;

        const now = new Date();
        const [slotHour, slotMinute] = time.split(':').map(Number);
        const slotTotal = slotHour * 60 + slotMinute;
        const nowTotal = now.getHours() * 60 + now.getMinutes() + 30; // buffer 30 menit

        return slotTotal <= nowTotal;
    };

    // Tutup dropdown kalau klik di luar
    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    useEffect(() => {
    if (value && isDisabled(value)) {
        onChange('');
    }
    }, [selectedDate]);

    return (
        <div ref={ref} className="relative">
            {/* Trigger button */}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`w-full flex items-center justify-between pl-11 pr-4 py-3 rounded-2xl text-sm font-semibold transition
                    ${error
                        ? 'border border-red-500/50 bg-red-500/5 text-white'
                        : open
                        ? 'border border-amber-500/50 bg-amber-500/[0.05] text-white'
                        : value
                        ? 'border border-white/10 bg-white/[0.04] text-white hover:border-amber-500/40 hover:bg-amber-500/[0.04]'
                        : 'border border-white/10 bg-white/[0.04] text-gray-600 hover:border-amber-500/40'
                    }`}
            >
                {/* Clock icon */}
                <Clock3
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <span>{value ? `${value} WIB` : '-- Pilih Jam Booking --'}</span>

                <ChevronDown
                    size={14}
                    className={`text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                />
            </button>

            {/* Dropdown panel */}
            {open && (
                <div className="absolute top-[calc(100%+6px)] left-0 right-0 z-50 rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
                    style={{ background: '#131c2e' }}
                >
                    <div className="max-h-[110px] overflow-y-auto p-1.5"
                        style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(245,158,11,0.3) transparent' }}
                    >
                        {/* Grid 2 kolom — compact, tidak makan tempat */}
                        <div className="grid grid-cols-2 gap-1">
                            {TIME_SLOTS.map((time) => {
                                const disabled = isDisabled(time);
                                return (
                                <button
                                    key={time}
                                    type="button"
                                    disabled={isDisabled(time)}
                                    onClick={() => { onChange(time); setOpen(false); }}
                                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition text-left
                                        ${value === time
                                            ? 'bg-amber-500/12 text-amber-400'
                                            : 'text-white/55 hover:bg-amber-500/[0.07] hover:text-white/90'
                                        }`}
                                >
                                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                        disabled ? 'bg-white/10' : value === time ? 'bg-amber-400' : 'bg-white/15'
                                    }`} />
                                    {time}
                                    <span className={`ml-auto text-[10px] ${
                                        disabled ? 'text-white/10' : value === time ? 'text-amber-500/50' : 'text-white/20'
                                    }`}>
                                        {disabled ? 'lewat' : 'WIB'}
                                    </span>
                                </button>
                                )})}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        car_name: '',
        plate_number: '',
        order_date: '',
        order_time: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('user.order.store'));
    };

    return (
        <AppLayout>

            {/* Header */}
            <div className="mb-5 flex flex-col md:flex-row md:items-center md:justify-between max-w-3xl mx-auto gap-5">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-2">
                        Create Booking
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                        Pesan Cuci Mobil
                    </h2>

                    <p className="text-gray-500 text-sm max-w-md mt-2">
                        Pilih jadwal terbaik untuk kendaraan kamu dengan sistem booking realtime modern.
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

            {/* Form Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8 relative overflow-hidden"
            >

                {/* Glow */}
                <div className="absolute top-0 right-0 w-56 h-56 bg-blue-500/10 blur-3xl rounded-full" />

                {/* Title */}
                <div className="relative z-10 flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                        <Sparkles className="text-blue-400" size={24} />
                    </div>

                    <div>
                        <h3 className="text-xl font-black text-white">
                            Informasi Booking
                        </h3>

                        <p className="text-sm text-gray-500">
                            Lengkapi data kendaraan dan jadwal booking kamu.
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={submit} className="space-y-5 relative z-10">

                    {/* Nama Mobil */}
                    <div>
                        <label className="block text-[11px] uppercase tracking-widest font-semibold text-gray-300 mb-2">
                            Nama Mobil
                        </label>

                        <div className="relative">
                            <Car
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                            />

                            <input
                                type="text"
                                value={data.car_name}
                                onChange={(e) => setData('car_name', e.target.value)}
                                placeholder="Contoh: Honda Brio"
                                className={`w-full pl-12 pr-4 py-3 bg-gray-800 border ${
                                    errors.car_name
                                        ? 'border-red-500'
                                        : 'border-gray-700'
                                } text-white rounded-2xl text-sm focus:outline-none focus:border-blue-500 transition placeholder-gray-500`}
                            />
                        </div>

                        {errors.car_name && (
                            <p className="text-red-400 text-xs mt-1">
                                {errors.car_name}
                            </p>
                        )}
                    </div>

                    {/* Plat Nomor */}
                    <div>
                        <label className="block text-[11px] uppercase tracking-widest font-semibold text-gray-300 mb-2">
                            Plat Nomor
                        </label>

            
                        
                        <input
                            type="text"
                            value={data.plate_number}
                            onChange={(e) =>
                                setData(
                                    'plate_number',
                                    e.target.value.toUpperCase()
                                )
                            }
                            placeholder="Contoh: BP 1234 ABC"
                            className={`w-full bg-gray-800 border ${
                                errors.plate_number
                                    ? 'border-red-500'
                                    : 'border-gray-700'
                            } text-white rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition placeholder-gray-500 uppercase`}
                        />
                        

                        {errors.plate_number && (
                            <p className="text-red-400 text-xs mt-1">
                                {errors.plate_number}
                            </p>
                        )}
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* Date */}
                        <div>
                            <label className="block text-[11px] uppercase tracking-widest font-semibold text-gray-300 mb-2">
                                Tanggal Booking
                            </label>

                            <div className="relative">
                                <CalendarDays
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type="date"
                                    value={data.order_date}
                                    onChange={(e) =>
                                        setData('order_date', e.target.value)
                                    }
                                    min={
                                        new Date()
                                            .toISOString()
                                            .split('T')[0]
                                    }
                                    max={
                                        new Date(Date.now() + 86400000)
                                            .toISOString()
                                            .split('T')[0]
                                    }
                                    className={`w-full pl-12 pr-4 py-3 bg-gray-800 border ${
                                        errors.order_date
                                            ? 'border-red-500'
                                            : 'border-gray-700'
                                    } text-white rounded-2xl text-sm focus:outline-none focus:border-blue-500 transition`}
                                />
                            </div>

                            {errors.order_date && (
                                <p className="text-red-400 text-xs mt-1">
                                    {errors.order_date}
                                </p>
                            )}
                        </div>

                        {/* Time */}
                        <div>
                            <label className="block text-[11px] uppercase tracking-widest font-semibold text-gray-300 mb-2">
                                Jam Booking
                            </label>
                            <div className="relative">
                                <TimePicker
                                    value={data.order_time}
                                    onChange={(val) => setData('order_time', val)}
                                    error={errors.order_time}
                                    selectedDate={data.order_date}
                                />
                            </div>
    
                            {errors.order_time && (
                                <p className="text-red-400 text-xs mt-1">
                                    {errors.order_time}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col md:flex-row gap-3 pt-5">
                        <Link
                            href={route('user.dashboard')}
                            className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] text-gray-300 hover:text-white transition font-semibold text-sm"
                        >
                            Batal
                        </Link>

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
                            {processing ? 'Memproses...' : 'Pesan Sekarang'}
                        </button>
                    </div>

                </form>
            </motion.div>
        </AppLayout>
    );
}