"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

type Offer = {
	id: string;
	price_cents: number;
	make?: string;
	model?: string;
	seats?: number;
	transmission?: string;
	fuel?: string;
	rating?: number;
	image_url?: string;
	provider_name?: string;
};

export default function ComparePage() {
	const params = useSearchParams();
	const ids = (params.get("ids") || "").split(",").filter(Boolean);
	const [offers, setOffers] = useState<Offer[]>([]);

	useEffect(() => {
		if (ids.length === 0) return;
		const url = new URL(`/api/offers`, window.location.origin);
		url.searchParams.set("limit", "100");
		fetch(url.toString()).then((r) => r.json()).then((data) => {
			const byId = new Map<string, Offer>();
			for (const o of data.offers || []) byId.set(o.id, o);
			setOffers(ids.map((i) => byId.get(i)).filter(Boolean) as Offer[]);
		});
	}, [ids.join(",")]);

	const best = useMemo(() => {
		if (offers.length === 0) return {} as any;
		const minPrice = Math.min(...offers.map((o) => o.price_cents));
		const maxRating = Math.max(...offers.map((o) => o.rating || 0));
		return { minPrice, maxRating };
	}, [offers]);

	function mark(val: boolean) {
		return <span className={val ? "text-green-400" : "text-red-400"}>{val ? "✓" : "✗"}</span>;
	}

	const getCarColor = (index: number) => {
		const colors = [
			{ from: 'from-red-600', to: 'to-orange-500', accent: 'red-400', shadow: 'rgba(239, 68, 68, 0.3)' },
			{ from: 'from-blue-600', to: 'to-indigo-500', accent: 'blue-400', shadow: 'rgba(59, 130, 246, 0.3)' },
			{ from: 'from-green-600', to: 'to-emerald-500', accent: 'green-400', shadow: 'rgba(34, 197, 94, 0.3)' },
		];
		return colors[index % colors.length];
	};

	return (
		<div className="mx-auto max-w-7xl px-4 py-8 bg-gradient-to-b from-slate-900 to-black min-h-screen">
			<motion.h1 
				className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent"
				initial={{ opacity: 0, y: -30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
			>
				Compare Premium Cars
			</motion.h1>
			
			{offers.length === 0 ? (
				<motion.div 
					className="text-center text-white/70 mt-20"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.5 }}
				>
					<div className="text-6xl mb-4">🚗</div>
					<div className="text-xl">Select cars on the results page to compare.</div>
				</motion.div>
			) : (
				<div className="space-y-8">
					{/* 3D Car Display Section */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
						{offers.map((o, index) => {
							const colors = getCarColor(index);
							return (
								<motion.div
									key={o.id}
									className="relative group"
									initial={{ opacity: 0, y: 50 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.8, delay: index * 0.2 }}
									whileHover={{ scale: 1.02, y: -5 }}
								>
									<div className={`card p-6 bg-gradient-to-br ${colors.from}/20 ${colors.to}/20 border-${colors.accent}/30 hover:border-${colors.accent}/50 transition-all duration-500`}>
										{/* 3D Car Container */}
										<motion.div
											className="relative h-48 mb-6 perspective-1000"
											whileHover={{ rotateY: 15, rotateX: 5 }}
											transition={{ duration: 0.6 }}
										>
											<motion.div
												className={`absolute inset-0 bg-gradient-to-br ${colors.from} via-${colors.from.replace('600', '500')} ${colors.to} rounded-2xl shadow-2xl transform-gpu`}
												animate={{ 
													boxShadow: [
														`0 20px 40px ${colors.shadow}`,
														`0 25px 50px ${colors.shadow.replace('0.3', '0.4')}`,
														`0 20px 40px ${colors.shadow}`
													]
												}}
												transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
											>
												{/* Car Body */}
												<div className={`absolute inset-4 bg-gradient-to-r ${colors.from.replace('600', '700')} ${colors.to.replace('500', '600')} rounded-xl`}>
													{/* Windows */}
													<div className="absolute top-2 left-6 w-12 h-6 bg-cyan-200/60 rounded-sm" />
													<div className="absolute top-2 right-6 w-12 h-6 bg-cyan-200/60 rounded-sm" />
													{/* Wheels */}
													<motion.div
														className="absolute bottom-2 left-4 w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-600"
														animate={{ rotate: 360 }}
														transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
													/>
													<motion.div
														className="absolute bottom-2 right-4 w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-600"
														animate={{ rotate: 360 }}
														transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
													/>
													{/* Headlights */}
													<motion.div
														className="absolute top-1/2 -right-1 w-3 h-2 bg-yellow-300 rounded-full"
														animate={{ opacity: [0.5, 1, 0.5] }}
														transition={{ duration: 1, repeat: Infinity }}
													/>
												</div>
												{/* Shine effect */}
												<motion.div
													className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl"
													animate={{ x: ["-100%", "100%"] }}
													transition={{ duration: 3, repeat: Infinity, delay: index + 1 }}
												/>
											</motion.div>
										</motion.div>

										<div className="text-center">
											<h3 className={`text-2xl font-bold mb-2 bg-gradient-to-r from-${colors.accent} to-${colors.accent.replace('400', '300')} bg-clip-text text-transparent`}>
												{o.make} {o.model}
											</h3>
											<p className="text-white/70 mb-4">{o.provider_name}</p>
											<motion.div 
												className={`text-3xl font-bold text-${colors.accent} mb-2`}
												animate={{ 
													textShadow: [`0 0 0px currentColor`, `0 0 10px currentColor`, `0 0 0px currentColor`]
												}}
												transition={{ duration: 2, repeat: Infinity }}
											>
												${Math.round(o.price_cents/100)}/day
											</motion.div>
											{o.price_cents === best.minPrice && (
												<motion.div 
													className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-bold"
													animate={{ scale: [1, 1.05, 1] }}
													transition={{ duration: 1, repeat: Infinity }}
												>
													🏆 BEST PRICE
												</motion.div>
											)}
											{(o.rating ?? 0) === best.maxRating && (
												<motion.div 
													className="inline-block px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-bold ml-2"
													animate={{ scale: [1, 1.05, 1] }}
													transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
												>
													⭐ TOP RATED
												</motion.div>
											)}
										</div>
									</div>
								</motion.div>
							);
						})}
					</div>

					{/* Detailed Comparison Table */}
					<motion.div 
						className="card p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl"
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.8 }}
					>
						<h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
							Detailed Specifications
						</h2>
						<div className="overflow-x-auto">
							<table className="w-full border-separate border-spacing-0 text-sm">
								<thead>
									<tr>
										<th className="sticky left-0 z-10 bg-slate-900/90 px-4 py-3 text-left rounded-tl-xl border-b border-white/10">
											<span className="text-white/90 font-bold">Specification</span>
										</th>
										{offers.map((o, index) => {
											const colors = getCarColor(index);
											return (
												<th key={o.id} className={`px-4 py-3 text-left border-b border-white/10 ${index === offers.length - 1 ? 'rounded-tr-xl' : ''}`}>
													<motion.div 
														className="flex items-center gap-3"
														whileHover={{ scale: 1.05 }}
													>
														<motion.div 
															className={`h-12 w-16 rounded-lg overflow-hidden bg-gradient-to-br ${colors.from}/20 ${colors.to}/20 border border-${colors.accent}/30`}
															whileHover={{ scale: 1.1, rotate: 2 }}
														>
															{o.image_url ? (
																<img src={o.image_url} className="h-full w-full object-cover" alt={`${o.make} ${o.model}`}/>
															) : (
																<div className="h-full w-full flex items-center justify-center text-2xl">🚗</div>
															)}
														</motion.div>
														<div>
															<div className={`font-bold text-${colors.accent}`}>{o.make} {o.model}</div>
															<div className="text-white/60 text-xs">{o.provider_name}</div>
														</div>
													</motion.div>
												</th>
											);
										})}
									</tr>
								</thead>
								<tbody>
									{[
										{ label: 'Price', key: 'price_cents', format: (val: number) => `$${Math.round(val/100)}`, highlight: (val: number) => val === best.minPrice },
										{ label: 'Rating', key: 'rating', format: (val: number) => `${(val || 0).toFixed(1)}⭐`, highlight: (val: number) => (val || 0) === best.maxRating },
										{ label: 'Seats', key: 'seats', format: (val: number) => `${val}`, highlight: () => false },
										{ label: 'Transmission', key: 'transmission', format: (val: string) => val, highlight: () => false },
										{ label: 'Fuel', key: 'fuel', format: (val: string) => val, highlight: () => false },
									].map((spec: any, specIndex) => (
										<motion.tr 
											key={spec.label}
											className="hover:bg-white/5 transition-colors"
											initial={{ opacity: 0, x: -20 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 1 + specIndex * 0.1 }}
										>
											<td className="sticky left-0 bg-slate-900/90 px-4 py-3 font-medium text-white/80 border-b border-white/5">
												{spec.label}
											</td>
											{offers.map((o, index) => {
												const colors = getCarColor(index);
												const value = (o as any)[spec.key];
												const isHighlighted = spec.highlight(value);
												return (
													<td key={o.id} className={`px-4 py-3 border-b border-white/5 ${isHighlighted ? `text-${colors.accent} font-bold` : 'text-white/80'}`}>
														<motion.div
															whileHover={{ scale: 1.05 }}
															className="flex items-center gap-2"
														>
															{spec.format(value)}
															{isHighlighted && <span className="text-green-400">✓</span>}
														</motion.div>
													</td>
												);
											})}
										</motion.tr>
									))}
								</tbody>
							</table>
						</div>
					</motion.div>
				</div>
			)}
		</div>
	);
}
