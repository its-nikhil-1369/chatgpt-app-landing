"use client";
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Calendar, Users, CreditCard, Check, ShieldCheck, Star } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

// Mock data - replace with API
const rooms = [
    { id: 'standard', name: 'Standard Room', price: 1500 },
    { id: 'executive', name: 'Executive Twin', price: 2500 },
    { id: 'suite', name: 'Luxury Suite', price: 4500 },
];

function BookingForm() {
    const searchParams = useSearchParams();
    const preSelectedRoom = searchParams.get('room') || 'standard';

    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            roomType: preSelectedRoom,
            guests: 2,
            checkIn: '',
            checkOut: ''
        }
    });

    const [totalPrice, setTotalPrice] = useState(0);
    const [isSuccess, setIsSuccess] = useState(false);

    const selectedRoom = watch('roomType');
    const checkInDate = watch('checkIn');
    const checkOutDate = watch('checkOut');

    useEffect(() => {
        if (selectedRoom && checkInDate && checkOutDate) {
            const room = rooms.find(r => r.id === selectedRoom);
            const start = new Date(checkInDate);
            const end = new Date(checkOutDate);
            const diffTime = Math.abs(end - start);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays > 0 && room) {
                setTotalPrice(diffDays * room.price);
            } else {
                setTotalPrice(0);
            }
        }
    }, [selectedRoom, checkInDate, checkOutDate]);

    const onSubmit = async (data) => {
        console.log(data);
        // TODO: Call Backend API
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl text-center max-w-2xl mx-auto border border-gray-100 relative z-30 -mt-20">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <Check size={48} />
                </div>
                <h2 className="text-4xl font-serif font-bold text-primary mb-4">Booking Confirmed!</h2>
                <p className="text-muted mb-10 text-lg">
                    Thank you for choosing Hotel Chandradeep Regency. We have sent a confirmation email to your address.
                </p>
                <button onClick={() => setIsSuccess(false)} className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-secondary transition-colors">
                    Make another booking
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 -mt-20 relative z-30">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Form Section */}
                <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-gold"></div>
                    <h2 className="text-3xl font-serif font-bold text-primary mb-8 flex items-center gap-3">
                        <span className="bg-accent p-2 rounded-lg text-secondary"><Calendar size={24} /></span>
                        Guest Details
                    </h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                        {/* Room Selection */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-primary ml-1">Select Room</label>
                            <div className="relative">
                                <select
                                    {...register('roomType')}
                                    className="w-full px-6 py-4 rounded-xl bg-accent border-transparent focus:bg-white focus:border-secondary focus:ring-0 transition-all outline-none appearance-none cursor-pointer font-medium text-gray-700"
                                >
                                    {rooms.map(room => (
                                        <option key={room.id} value={room.id}>{room.name} - ₹{room.price.toLocaleString()}/night</option>
                                    ))}
                                </select>
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                                    <Star size={16} className="text-secondary fill-secondary" />
                                </div>
                            </div>
                        </div>

                        {/* Dates */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Check-In</label>
                                <input
                                    type="date"
                                    {...register('checkIn', { required: true })}
                                    className="w-full px-6 py-4 rounded-xl bg-accent border-transparent focus:bg-white focus:border-secondary focus:ring-0 transition-all outline-none text-gray-700 font-medium"
                                />
                                {errors.checkIn && <span className="text-red-500 text-xs ml-1">Required</span>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Check-Out</label>
                                <input
                                    type="date"
                                    {...register('checkOut', { required: true })}
                                    className="w-full px-6 py-4 rounded-xl bg-accent border-transparent focus:bg-white focus:border-secondary focus:ring-0 transition-all outline-none text-gray-700 font-medium"
                                />
                                {errors.checkOut && <span className="text-red-500 text-xs ml-1">Required</span>}
                            </div>
                        </div>

                        {/* Guests */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-primary ml-1">Number of Guests</label>
                            <div className="relative">
                                <Users className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="number"
                                    min="1"
                                    max="10"
                                    {...register('guests', { required: true, min: 1 })}
                                    className="w-full pl-14 pr-6 py-4 rounded-xl bg-accent border-transparent focus:bg-white focus:border-secondary focus:ring-0 transition-all outline-none font-medium"
                                />
                            </div>
                        </div>

                        <div className="h-px bg-gray-100 my-8"></div>

                        {/* Personal Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Full Name</label>
                                <input
                                    type="text"
                                    {...register('name', { required: true })}
                                    className="w-full px-6 py-4 rounded-xl bg-accent border-transparent focus:bg-white focus:border-secondary focus:ring-0 transition-all outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Phone Number</label>
                                <input
                                    type="tel"
                                    {...register('phone', { required: true })}
                                    className="w-full px-6 py-4 rounded-xl bg-accent border-transparent focus:bg-white focus:border-secondary focus:ring-0 transition-all outline-none"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-primary ml-1">Email Address</label>
                            <input
                                type="email"
                                {...register('email', { required: true })}
                                className="w-full px-6 py-4 rounded-xl bg-accent border-transparent focus:bg-white focus:border-secondary focus:ring-0 transition-all outline-none"
                                placeholder="john@example.com"
                            />
                        </div>

                        <button type="submit" className="w-full bg-primary hover:bg-secondary text-white px-8 py-5 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-glow flex items-center justify-center gap-3 group mt-8">
                            <CreditCard size={20} /> Confirm Booking
                        </button>

                        <p className="text-center text-xs text-muted flex items-center justify-center gap-1">
                            <ShieldCheck size={14} className="text-green-500" /> Secure SSL Encryption. Your data is safe.
                        </p>
                    </form>
                </div>

                {/* Summary Section */}
                <div className="lg:col-span-1">
                    <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-32">
                        <h3 className="text-2xl font-serif font-bold mb-6 border-b border-white/10 pb-4">Booking Summary</h3>

                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Room Type</span>
                                <span className="font-bold text-secondary">{rooms.find(r => r.id === selectedRoom)?.name}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Check-In</span>
                                <span className="font-medium">{checkInDate || '-'}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Check-Out</span>
                                <span className="font-medium">{checkOutDate || '-'}</span>
                            </div>

                            <div className="border-t border-white/10 pt-6 mt-6">
                                <div className="flex justify-between items-center text-lg">
                                    <span className="font-bold">Total Amount</span>
                                    <span className="font-bold text-3xl text-secondary">₹{totalPrice.toLocaleString()}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-2 text-right">*Includes all taxes</p>
                            </div>
                        </div>

                        <div className="mt-8 bg-white/5 p-4 rounded-xl text-sm text-gray-300 leading-relaxed">
                            <p className="mb-2 font-bold text-white">Cancellation Policy:</p>
                            Free cancellation up to 24 hours before check-in. Late cancellations are subject to one night's charge.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function BookingPage() {
    return (
        <div className="bg-accent min-h-screen pb-20">
            <PageHeader
                title="Complete Your Reservation"
                subtitle="Secure your stay at Hotel Chandradeep Regency in just a few steps."
                bgImage="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                breadcrumb="Booking"
            />

            <Suspense fallback={<div className="text-center py-20">Loading booking form...</div>}>
                <BookingForm />
            </Suspense>
        </div>
    );
}
