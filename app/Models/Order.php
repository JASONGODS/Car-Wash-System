<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
class Order extends Model
{
    protected $fillable = [
        'user_id',
        'car_name',
        'plate_number',
        'order_date',
        'order_time',
        'status',
        'created_by_admin'
    ];

    protected $casts = [
        'order_date' => 'date',
        'created_by_admin' => 'boolean',
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function payment() {
        return $this->hasOne(Payment::class);
    }

    public function scopeStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    public function scopeToday($query)
    {
        return $query->whereDate('order_date', today());
    }

    public static function hasConflict($date, $time, $excludeId = null): bool {
        return self::where('order_date', $date)
        ->where('order_time', $time)
        ->when($excludeId, fn($q) => $q->where('id', '!', $excludeId))
        ->exists();
    }

    public function statusBadge(): array
    {
        return match($this->status) {
            'menunggu_pembayaran' => ['label' => 'Belum Bayar', 'class' => 'bg-gray-100 text-gray-800'],
            'konfirmasi' => ['label' => 'Konfirmasi', 'class' => 'bg-orange-100 text-orange-800'],
            'pending'  => ['label' => 'Pending',  'class' => 'bg-yellow-100 text-yellow-800'],
            'proses'   => ['label' => 'Proses',   'class' => 'bg-blue-100 text-blue-800'],
            'selesai'  => ['label' => 'Selesai',  'class' => 'bg-green-100 text-green-800'],
            default    => ['label' => 'Unknown',  'class' => 'bg-gray-100 text-gray-800'],
        };
    }
}
