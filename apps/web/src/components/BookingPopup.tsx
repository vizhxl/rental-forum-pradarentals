"use client";
import { useState } from "react";

type Offer = {
	id: string;
	make?: string;
	model?: string;
	price_cents: number;
	currency: string;
	image_url?: string;
	provider_name?: string;
};

interface BookingPopupProps {
	offer: Offer;
	isOpen: boolean;
	onClose: () => void;
}

export function BookingPopup({ offer, isOpen, onClose }: BookingPopupProps) {
	const [days, setDays] = useState(1);
	
	if (!isOpen) return null;

	const dailyPrice = Math.round(offer.price_cents / 100);
	const totalAmount = dailyPrice * days;

	const handleBooking = () => {
		// Here you could integrate with actual booking system
		alert(`Booking confirmed for ${days} day(s)! Total: $${totalAmount}`);
		onClose();
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
			<div className="mx-4 w-full max-w-md rounded-lg bg-slate-900 border border-white/20 p-6">
				<div className="flex items-center justify-between mb-4">
					<h2 className="text-xl font-bold text-white">Book Your Rental</h2>
					<button
						onClick={onClose}
						className="text-white/70 hover:text-white text-2xl"
					>
						×
					</button>
				</div>

				<div className="mb-6">
					{offer.image_url && (
						<img
							src={offer.image_url}
							alt={`${offer.make} ${offer.model}`}
							className="w-full h-32 object-cover rounded-lg mb-4"
						/>
					)}
					<h3 className="text-lg font-semibold text-white">
						{offer.make} {offer.model}
					</h3>
					<p className="text-white/70">{offer.provider_name}</p>
				</div>

				<div className="space-y-4">
					<div>
						<label className="block text-white/70 mb-2">
							Number of Days
						</label>
						<div className="flex items-center gap-3">
							<button
								onClick={() => setDays(Math.max(1, days - 1))}
								className="w-10 h-10 rounded-md bg-white/10 border border-white/20 text-white hover:bg-white/20"
							>
								-
							</button>
							<input
								type="number"
								min="1"
								value={days}
								onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
								className="w-20 text-center rounded-md bg-white/10 border border-white/20 text-white px-3 py-2"
							/>
							<button
								onClick={() => setDays(days + 1)}
								className="w-10 h-10 rounded-md bg-white/10 border border-white/20 text-white hover:bg-white/20"
							>
								+
							</button>
						</div>
					</div>

					<div className="bg-white/5 rounded-lg p-4">
						<div className="flex justify-between items-center mb-2">
							<span className="text-white/70">Daily Rate:</span>
							<span className="text-white">${dailyPrice}</span>
						</div>
						<div className="flex justify-between items-center mb-2">
							<span className="text-white/70">Duration:</span>
							<span className="text-white">{days} day{days !== 1 ? 's' : ''}</span>
						</div>
						<hr className="border-white/20 my-2" />
						<div className="flex justify-between items-center">
							<span className="text-white font-semibold">Total Amount:</span>
							<span className="text-white font-bold text-xl">${totalAmount}</span>
						</div>
					</div>

					<div className="flex gap-3">
						<button
							onClick={onClose}
							className="flex-1 rounded-md border border-white/20 bg-white/10 px-4 py-2 text-white hover:bg-white/20"
						>
							Cancel
						</button>
						<button
							onClick={handleBooking}
							className="flex-1 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
						>
							Confirm Booking
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
