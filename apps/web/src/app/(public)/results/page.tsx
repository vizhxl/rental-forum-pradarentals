"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookingPopup } from "@/components/BookingPopup";

type Offer = {
	id: string;
	listing_id: string;
	provider_id: string;
	price_cents: number;
	currency: string;
	deep_link: string;
	provider_name?: string;
	provider_logo_url?: string;
	city?: string;
	make?: string;
	model?: string;
	car_type?: string;
	seats?: number;
	transmission?: string;
	fuel?: string;
	image_url?: string;
	rating?: number;
};

const DEFAULT_FILTERS = {
	minPrice: 0,
	maxPrice: 100000,
	carType: "",
	seats: "",
	transmission: "",
	fuel: "",
	provider: "",
	minRating: 0
};

export default function ResultsPage() {
	const params = useSearchParams();
	const router = useRouter();
	const initialCity = params.get("city") || "";
	const [offers, setOffers] = useState<Offer[]>([]);
	const [loading, setLoading] = useState(false);
	const [city, setCity] = useState(initialCity);
	const [filters, setFilters] = useState({ ...DEFAULT_FILTERS });
	const [selected, setSelected] = useState<string[]>([]);
	const [sort, setSort] = useState("best");
	const [bookingOffer, setBookingOffer] = useState<Offer | null>(null);

	function toggleSelected(id: string) {
		setSelected((prev) => {
			if (prev.includes(id)) return prev.filter((x) => x !== id);
			if (prev.length >= 3) return prev; // limit to 3
			return [...prev, id];
		});
	}

	function buildUrl(cityArg: string, filtersArg: typeof DEFAULT_FILTERS) {
		const url = new URL(`/api/offers`, window.location.origin);
		if (cityArg) url.searchParams.set("city", cityArg);
		if (filtersArg.minPrice) url.searchParams.set("min_price", String(filtersArg.minPrice));
		if (filtersArg.maxPrice) url.searchParams.set("max_price", String(filtersArg.maxPrice));
		if (filtersArg.carType) url.searchParams.set("car_type", filtersArg.carType);
		if (filtersArg.seats) url.searchParams.set("seats", filtersArg.seats);
		if (filtersArg.transmission) url.searchParams.set("transmission", filtersArg.transmission);
		if (filtersArg.fuel) url.searchParams.set("fuel", filtersArg.fuel);
		if (filtersArg.provider) url.searchParams.set("provider", filtersArg.provider);
		if (filtersArg.minRating) url.searchParams.set("min_rating", String(filtersArg.minRating));
		url.searchParams.set("limit", "50");
		return url;
	}

	async function fetchOffersWith(cityArg = city, filtersArg = filters) {
		setLoading(true);
		try {
			const url = buildUrl(cityArg, filtersArg);
			const res = await fetch(url.toString());
			const data = await res.json();
			setOffers(data.offers || []);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchOffersWith();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const filtered = useMemo(() => {
		return offers.filter((o) => {
			if (o.price_cents < filters.minPrice) return false;
			if (o.price_cents > filters.maxPrice) return false;
			if (filters.carType && o.car_type !== filters.carType) return false;
			if (filters.seats && String(o.seats || "") !== filters.seats) return false;
			if (filters.transmission && o.transmission !== filters.transmission) return false;
			if (filters.fuel && o.fuel !== filters.fuel) return false;
			if (filters.provider && !(o.provider_name || "").toLowerCase().includes(filters.provider.toLowerCase())) return false;
			if (filters.minRating && (o.rating || 0) < filters.minRating) return false;
			return true;
		});
	}, [offers, filters]);

	const sorted = useMemo(() => {
		const copy = [...filtered];
		if (sort === "price_asc") copy.sort((a, b) => a.price_cents - b.price_cents);
		else if (sort === "price_desc") copy.sort((a, b) => b.price_cents - a.price_cents);
		else copy.sort((a, b) => (b.rating || 0) - (a.rating || 0) || a.price_cents - b.price_cents);
		return copy;
	}, [filtered, sort]);

	const selectClass = "mt-1 w-full rounded-md bg-slate-800 text-white px-2 py-2 border border-white/20 focus:outline-none";

	return (
		<div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:grid-cols-12">
			<aside className="md:col-span-3 card p-4">
				<h2 className="text-lg font-semibold">Filters</h2>
				<div className="mt-4 space-y-4 text-sm text-white/80">
					<div>
						<label className="block text-white/70">City</label>
						<input className="mt-1 w-full rounded-md bg-white/10 px-3 py-2 text-white" placeholder="e.g., Dubai" value={city} onChange={(e) => setCity(e.target.value)} />
					</div>
					<div>
						<label className="block text-white/70">Price range (${filters.minPrice/100} - ${filters.maxPrice/100})</label>
						<input type="range" min={0} max={100000} step={500} value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: Number(e.target.value) })} className="w-full" />
						<input type="range" min={0} max={200000} step={500} value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })} className="w-full" />
					</div>
					<div>
						<label>Car type</label>
						<select className={selectClass} value={filters.carType} onChange={(e) => setFilters({ ...filters, carType: e.target.value })}>
							<option value="">Any</option>
							<option>Sports</option>
							<option>SUV</option>
							<option>Sedan</option>
						</select>
					</div>
					<div className="grid grid-cols-2 gap-2">
						<div>
							<label>Seats</label>
							<select className={selectClass} value={filters.seats} onChange={(e) => setFilters({ ...filters, seats: e.target.value })}>
								<option value="">Any</option>
								<option value="2">2</option>
								<option value="4">4</option>
								<option value="5">5</option>
							</select>
						</div>
						<div>
							<label>Transmission</label>
							<select className={selectClass} value={filters.transmission} onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}>
								<option value="">Any</option>
								<option>Automatic</option>
								<option>Manual</option>
							</select>
						</div>
					</div>
					<div className="grid grid-cols-2 gap-2">
						<div>
							<label>Fuel</label>
							<select className={selectClass} value={filters.fuel} onChange={(e) => setFilters({ ...filters, fuel: e.target.value })}>
								<option value="">Any</option>
								<option>Petrol</option>
								<option>Diesel</option>
								<option>Electric</option>
							</select>
						</div>
						<div>
							<label>Provider</label>
							<input className="mt-1 w-full rounded-md bg-white/10 px-2 py-2 text-white" placeholder="Name" value={filters.provider} onChange={(e) => setFilters({ ...filters, provider: e.target.value })} />
						</div>
					</div>
					<div>
						<label>Min rating</label>
						<select className={selectClass} value={String(filters.minRating)} onChange={(e) => setFilters({ ...filters, minRating: Number(e.target.value) })}>
							<option value="0">Any</option>
							<option value="3">3+</option>
							<option value="4">4+</option>
							<option value="4.5">4.5+</option>
						</select>
					</div>
					<div className="flex gap-2">
						<button onClick={() => fetchOffersWith()} className="btn-primary w-full">Search</button>
						<button onClick={() => { setCity(""); setFilters({ ...DEFAULT_FILTERS }); fetchOffersWith("", { ...DEFAULT_FILTERS }); }} className="w-full rounded-md border bg-white/10 px-3 py-2">Reset</button>
					</div>
				</div>
			</aside>
			<main className="md:col-span-9 space-y-4">
				<div className="flex items-center justify-between">
					<h1 className="text-2xl font-bold">Results {loading && <span className="text-sm text-white/60">loading...</span>}</h1>
					<select className={selectClass.replace("w-full","") + " w-56"} value={sort} onChange={(e) => setSort(e.target.value)}>
						<option value="best">Best match</option>
						<option value="price_asc">Price: low to high</option>
						<option value="price_desc">Price: high to low</option>
					</select>
				</div>
				{offers.length === 0 && !loading && (
					<div className="text-white/70">No results. Try Search to fetch suggestions.</div>
				)}
				<ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
					{sorted.map((o, index) => (
						<motion.li 
							key={o.id} 
							className="group card p-6 hover:border-blue-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							whileHover={{ scale: 1.02, y: -5 }}
						>
							<div className="flex gap-4">
								<motion.div 
									className="h-28 w-40 overflow-hidden rounded-xl bg-white/10 relative"
									whileHover={{ scale: 1.05 }}
									transition={{ duration: 0.3 }}
								>
									{o.image_url ? (
										<>
											<img src={o.image_url} alt={`${o.make} ${o.model}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
											<div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
										</>
									) : null}
									{/* Flashing effect on hover */}
									<motion.div
										className="absolute inset-0 bg-white/20 rounded-xl"
										initial={{ opacity: 0 }}
										whileHover={{ 
											opacity: [0, 0.3, 0],
											transition: { duration: 0.6, repeat: 2 }
										}}
									/>
								</motion.div>
								<div className="flex-1">
									<div className="flex items-start justify-between gap-2">
										<div>
											<motion.h3 
												className="font-bold text-lg bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent"
												whileHover={{ scale: 1.05 }}
											>
												{o.make} {o.model}
											</motion.h3>
											<p className="text-sm text-white/70 mt-1">{o.transmission} • {o.seats} seats • {o.fuel}</p>
											{ o.city ? <p className="text-xs text-blue-300/80 mt-1 flex items-center gap-1"><span>📍</span>{o.city}</p> : null }
										</div>
										<div className="text-right">
											<div className="text-sm text-white/60">from</div>
											<motion.div 
												className="text-2xl font-bold text-green-400"
												animate={{ 
													textShadow: ["0 0 0px #10b981", "0 0 10px #10b981", "0 0 0px #10b981"]
												}}
												transition={{ duration: 2, repeat: Infinity }}
											>
												${Math.round(o.price_cents/100)}
											</motion.div>
											<motion.button 
												onClick={() => setBookingOffer(o)}
												className="btn-primary inline-block mt-2 w-24 text-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg text-sm"
												whileHover={{ 
													scale: 1.05,
													boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)"
												}}
												whileTap={{ scale: 0.95 }}
											>
												Book
											</motion.button>
										</div>
									</div>
									<div className="mt-4 flex items-center justify-between text-sm text-white/70">
										<div className="flex items-center gap-2">
											{o.provider_logo_url ? (
												<motion.img 
													src={o.provider_logo_url} 
													alt="provider" 
													className="h-6 w-6 rounded-full border border-white/20"
													whileHover={{ rotate: 360 }}
													transition={{ duration: 0.5 }}
												/>
											) : null}
											<span className="font-medium">{o.provider_name}</span>
											<motion.span 
												className="flex items-center gap-1"
												whileHover={{ scale: 1.1 }}
											>
												• {(o.rating ?? 0).toFixed(1)}⭐
											</motion.span>
										</div>
										<motion.label 
											className="flex items-center gap-2 text-white/80 cursor-pointer"
											whileHover={{ scale: 1.05 }}
										>
											<input 
												type="checkbox" 
												checked={selected.includes(o.id)} 
												onChange={() => toggleSelected(o.id)}
												className="rounded border-white/30 bg-white/10 text-blue-500 focus:ring-blue-500"
											/> 
											Select
										</motion.label>
									</div>
								</div>
							</div>
						</motion.li>
					))}
				</ul>

				{selected.length > 0 && (
					<div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur">
						<div className="flex items-center gap-3">
							<div className="text-sm text-white/80">Selected: {selected.length}/3</div>
							<button
								onClick={() => router.push(`/compare?ids=${selected.join(",")}`)}
								className="btn-primary"
							>
								Compare
							</button>
							<button onClick={() => setSelected([])} className="rounded-md border bg-white/10 px-3 py-2">Clear</button>
						</div>
					</div>
				)}

				<BookingPopup
					offer={bookingOffer!}
					isOpen={bookingOffer !== null}
					onClose={() => setBookingOffer(null)}
				/>
			</main>
		</div>
	);
}
