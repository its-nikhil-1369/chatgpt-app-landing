"use client";
import { Wifi, Coffee, Car, Shield, Wind, Tv, Utensils, Accessibility } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

export default function AmenitiesPage() {
    const amenities = [
        { icon: <Wifi size={32} />, title: "Free High-Speed WiFi", description: "Stay connected with our complimentary high-speed internet access available throughout the hotel." },
        { icon: <Wind size={32} />, title: "Air Conditioning", description: "All our rooms and banquet halls are fully air-conditioned for your comfort." },
        { icon: <Utensils size={32} />, title: "Restaurant", description: "Enjoy delicious Veg and Non-Veg delicacies at our in-house multi-cuisine restaurant." },
        { icon: <Car size={32} />, title: "Free Parking", description: "Ample parking space available for guests with 24/7 security surveillance." },
        { icon: <Shield size={32} />, title: "24/7 Security", description: "CCTV surveillance and round-the-clock security personnel to ensure your safety." },
        { icon: <Tv size={32} />, title: "Smart TV", description: "Entertainment at your fingertips with smart TVs in every room." },
        { icon: <Coffee size={32} />, title: "Room Service", description: "Prompt room service available to cater to your needs at any time." },
        { icon: <Accessibility size={32} />, title: "Elevator Access", description: "Modern elevators providing easy access to all floors for elderly and disabled guests." },
    ];

    return (
        <div className="bg-accent min-h-screen pb-20">
            <PageHeader
                title="Hotel Amenities"
                subtitle="We have upgraded our facilities to provide you with a superior and comfortable experience."
                bgImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                breadcrumb="Amenities"
            />

            <div className="container mx-auto px-6 -mt-20 relative z-30">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {amenities.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-3xl shadow-card hover:shadow-2xl transition-all duration-500 border border-gray-100 text-center group card-hover"
                        >
                            <div className="w-20 h-20 mx-auto bg-accent rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 shadow-inner">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-primary group-hover:text-secondary transition-colors">{item.title}</h3>
                            <p className="text-muted text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
