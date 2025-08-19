"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoWithText } from "@/components/Logo";
import { useRouter } from "next/navigation";

const carImages = [
	"https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1920&auto=format&fit=crop", // Porsche
	"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1920&auto=format&fit=crop", // BMW
	"https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1920&auto=format&fit=crop", // BMW X5
	"https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1920&auto=format&fit=crop", // Porsche Taycan
	"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1920&auto=format&fit=crop", // Mercedes
];

export default function HomePage() {
	const [currentImageIndex, setCurrentImageIndex] = useState(0);
	const [isNavigating, setIsNavigating] = useState(false);
	const router = useRouter();

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentImageIndex((prev) => (prev + 1) % carImages.length);
		}, 4000);
		return () => clearInterval(interval);
	}, []);

	const handleSearchClick = () => {
		setIsNavigating(true);
		setTimeout(() => {
			router.push("/results");
		}, 1500);
	};

	return (
		<main className="relative min-h-[80vh] overflow-hidden">
			{/* Animated Background Slideshow */}
			<div className="absolute inset-0 -z-10">
				{carImages.map((image, index) => (
					<motion.div
						key={index}
						className="absolute inset-0 bg-cover bg-center"
						style={{ backgroundImage: `url('${image}')` }}
						initial={{ opacity: 0, scale: 1.1 }}
						animate={{ 
							opacity: index === currentImageIndex ? 0.3 : 0,
							scale: index === currentImageIndex ? 1 : 1.1
						}}
						transition={{ duration: 1.5, ease: "easeInOut" }}
					/>
				))}
				{/* Gradient overlay */}
				<div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
			</div>

			{/* Floating car elements */}
			<div className="absolute inset-0 -z-5 overflow-hidden">
				<motion.div
					className="absolute top-20 left-10 text-6xl opacity-20"
					animate={{ 
						x: [0, 50, 0],
						y: [0, -20, 0],
						rotate: [0, 5, 0]
					}}
					transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
				>
					🚗
				</motion.div>
				<motion.div
					className="absolute bottom-32 right-20 text-4xl opacity-30"
					animate={{ 
						x: [0, -30, 0],
						y: [0, 15, 0],
						rotate: [0, -3, 0]
					}}
					transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
				>
					🏎️
				</motion.div>
				<motion.div
					className="absolute top-1/2 right-10 text-5xl opacity-25"
					animate={{ 
						x: [0, -40, 0],
						y: [0, 25, 0],
						rotate: [0, 8, 0]
					}}
					transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
				>
					🚙
				</motion.div>
			</div>

			{/* Car driving animation overlay */}
			{isNavigating && (
				<motion.div
					className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.3 }}
				>
					{/* Highway road with perspective */}
					<motion.div
						className="absolute inset-0 bg-gradient-to-t from-gray-800 via-gray-700 to-gray-900"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5 }}
					>
						{/* Road perspective lines */}
						<motion.div
							className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-full bg-yellow-400 opacity-60"
							style={{ clipPath: "polygon(49% 0%, 51% 0%, 52% 100%, 48% 100%)" }}
						/>
						
						{/* Moving road markings */}
						{Array.from({ length: 12 }).map((_, i) => (
							<motion.div
								key={i}
								className="absolute left-1/2 transform -translate-x-1/2 w-1 h-8 bg-yellow-300"
								style={{ 
									bottom: `${i * 8}%`,
									width: `${2 + i * 0.5}px`,
									height: `${20 + i * 2}px`
								}}
								animate={{ 
									y: [0, 800],
									opacity: [0, 1, 0]
								}}
								transition={{ 
									duration: 1, 
									repeat: Infinity, 
									delay: i * 0.1,
									ease: "linear"
								}}
							/>
						))}
					</motion.div>

					{/* Main driving car - sleek sports car */}
					<motion.div
						className="relative z-10"
						initial={{ x: "-50vw", y: 50, scale: 0.8 }}
						animate={{ 
							x: ["50vw", "60vw", "70vw"],
							y: [50, 45, 50],
							scale: [0.8, 1.2, 1.5],
							rotateY: [0, -5, 5, 0]
						}}
						transition={{ 
							duration: 2, 
							ease: [0.25, 0.46, 0.45, 0.94],
							times: [0, 0.6, 1]
						}}
					>
						{/* Car body with premium styling */}
						<motion.div
							className="relative"
							animate={{ 
								y: [0, -2, 2, 0],
								rotateX: [0, 1, -1, 0]
							}}
							transition={{ duration: 0.3, repeat: Infinity }}
						>
							{/* Car silhouette */}
							<motion.div
								className="w-40 h-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-lg shadow-2xl relative overflow-hidden"
								animate={{ 
									boxShadow: [
										"0 10px 30px rgba(59, 130, 246, 0.3)",
										"0 15px 40px rgba(147, 51, 234, 0.4)",
										"0 10px 30px rgba(59, 130, 246, 0.3)"
									]
								}}
								transition={{ duration: 1, repeat: Infinity }}
							>
								{/* Car windows */}
								<div className="absolute top-1 left-4 w-8 h-4 bg-cyan-200/80 rounded-sm" />
								<div className="absolute top-1 right-4 w-8 h-4 bg-cyan-200/80 rounded-sm" />
								
								{/* Car details */}
								<div className="absolute bottom-1 left-2 w-4 h-4 bg-gray-800 rounded-full border-2 border-gray-600" />
								<div className="absolute bottom-1 right-2 w-4 h-4 bg-gray-800 rounded-full border-2 border-gray-600" />
								
								{/* Car shine effect */}
								<motion.div
									className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
									animate={{ x: ["-100%", "100%"] }}
									transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
								/>
							</motion.div>

							{/* Headlights beam */}
							<motion.div
								className="absolute -right-8 top-1/2 transform -translate-y-1/2 w-16 h-1 bg-gradient-to-r from-yellow-200 to-transparent opacity-80"
								animate={{ 
									scaleX: [0.5, 1.5, 0.5],
									opacity: [0.4, 0.8, 0.4]
								}}
								transition={{ duration: 0.5, repeat: Infinity }}
							/>
							<motion.div
								className="absolute -right-6 top-1/2 transform -translate-y-1/2 w-12 h-0.5 bg-gradient-to-r from-yellow-300 to-transparent opacity-60"
								animate={{ 
									scaleX: [0.3, 1.2, 0.3],
									opacity: [0.2, 0.6, 0.2]
								}}
								transition={{ duration: 0.7, repeat: Infinity, delay: 0.2 }}
							/>

							{/* Exhaust smoke */}
							<motion.div
								className="absolute -left-12 bottom-2 w-20 h-4 bg-gradient-to-r from-gray-400/50 to-transparent rounded-full"
								animate={{ 
									scaleX: [0.5, 2, 0.5],
									scaleY: [0.5, 1.5, 0.5],
									opacity: [0.3, 0.7, 0.3],
									x: [0, -10, -20]
								}}
								transition={{ duration: 0.8, repeat: Infinity }}
							/>
						</motion.div>
					</motion.div>

					{/* Speed blur lines */}
					{Array.from({ length: 15 }).map((_, i) => (
						<motion.div
							key={i}
							className="absolute h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent"
							style={{ 
								top: `${15 + i * 5}%`,
								left: `${5 + (i % 4) * 20}%`,
								width: `${60 + i * 10}px`
							}}
							initial={{ scaleX: 0, opacity: 0 }}
							animate={{ 
								scaleX: [0, 1, 0],
								opacity: [0, 0.8, 0],
								x: [0, 200 + i * 20]
							}}
							transition={{ 
								duration: 0.4 + i * 0.05, 
								repeat: Infinity, 
								delay: i * 0.05,
								ease: "easeOut"
							}}
						/>
					))}

					{/* Particle effects */}
					{Array.from({ length: 20 }).map((_, i) => (
						<motion.div
							key={`particle-${i}`}
							className="absolute w-1 h-1 bg-blue-400 rounded-full"
							style={{ 
								top: `${Math.random() * 80 + 10}%`,
								left: `${Math.random() * 100}%`
							}}
							animate={{ 
								x: [0, -100 - Math.random() * 50],
								opacity: [0, 1, 0],
								scale: [0, 1, 0]
							}}
							transition={{ 
								duration: 0.8 + Math.random() * 0.4, 
								repeat: Infinity, 
								delay: Math.random() * 2,
								ease: "linear"
							}}
						/>
					))}

					{/* Enhanced loading text */}
					<motion.div
						className="absolute bottom-16 text-center"
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.8 }}
					>
						<motion.div
							className="text-3xl font-bold mb-2"
							animate={{ 
								backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
							}}
							style={{
								background: "linear-gradient(90deg, #ffffff, #60a5fa, #a855f7, #ec4899, #ffffff)",
								backgroundSize: "300% 100%",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
								backgroundClip: "text"
							}}
							transition={{ duration: 2, repeat: Infinity }}
						>
							Accelerating to your destination...
						</motion.div>
						<motion.div
							className="text-sm text-white/70"
							animate={{ opacity: [0.5, 1, 0.5] }}
							transition={{ duration: 1.5, repeat: Infinity }}
						>
							Premium cars • Instant booking • Best prices
						</motion.div>
					</motion.div>

					{/* Speedometer effect */}
					<motion.div
						className="absolute top-8 right-8 w-16 h-16 border-4 border-white/20 rounded-full flex items-center justify-center"
						animate={{ rotate: 360 }}
						transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
					>
						<motion.div
							className="text-white text-xs font-bold"
							animate={{ scale: [0.8, 1.2, 0.8] }}
							transition={{ duration: 0.5, repeat: Infinity }}
						>
							FAST
						</motion.div>
					</motion.div>
				</motion.div>
			)}

			<div className="mx-auto max-w-7xl px-4 py-24 relative z-10">
				{/* Logo Section */}
				<motion.div
					className="mb-12 text-center"
					initial={{ opacity: 0, y: -30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1 }}
				>
					<LogoWithText className="justify-center" />
				</motion.div>

				<motion.section 
					className="rounded-3xl border border-white/20 bg-white/10 p-10 shadow-2xl backdrop-blur-xl"
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
				>
					<motion.h1
						className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent text-center"
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 0.3 }}
					>
						Compare, book, and discuss rental cars
					</motion.h1>
					<motion.p 
						className="mt-4 text-xl text-white/90 max-w-2xl mx-auto text-center"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 0.6 }}
					>
						Premium car rentals with powerful search, filters, and community reviews.
					</motion.p>
					<motion.div 
						className="mt-10 flex flex-wrap gap-4 justify-center"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 0.9 }}
					>
						<motion.div
							whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
							whileTap={{ scale: 0.95 }}
						>
							<Link className="btn-primary text-lg px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg" href="/auth/register">
								Get started
							</Link>
						</motion.div>
						<motion.div
							whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
							whileTap={{ scale: 0.95 }}
						>
							<Link className="rounded-xl border border-white/30 bg-white/10 px-8 py-4 text-lg hover:bg-white/20 transition-all duration-300" href="/auth/login">
								I already have an account
							</Link>
						</motion.div>
					</motion.div>
				</motion.section>

				{/* Features Section */}
				<motion.div
					className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1, delay: 1.4 }}
				>
					<motion.div
						className="card p-6 text-center group hover:border-purple-400/50"
						whileHover={{ scale: 1.05, y: -5 }}
					>
						<motion.div
							className="text-4xl mb-4"
							animate={{ rotate: [0, 10, -10, 0] }}
							transition={{ duration: 2, repeat: Infinity }}
						>
							🏎️
						</motion.div>
						<h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
							Premium Fleet
						</h3>
						<p className="text-white/70">
							Luxury sports cars, SUVs, and sedans from top brands like Porsche, BMW, and Mercedes
						</p>
					</motion.div>

					<motion.div
						className="card p-6 text-center group hover:border-blue-400/50"
						whileHover={{ scale: 1.05, y: -5 }}
					>
						<motion.div
							className="text-4xl mb-4"
							animate={{ scale: [1, 1.2, 1] }}
							transition={{ duration: 2, repeat: Infinity }}
						>
							⚡
						</motion.div>
						<h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
							Instant Booking
						</h3>
						<p className="text-white/70">
							Book your dream car in seconds with our streamlined process and real-time availability
						</p>
					</motion.div>

					<motion.div
						className="card p-6 text-center group hover:border-green-400/50"
						whileHover={{ scale: 1.05, y: -5 }}
					>
						<motion.div
							className="text-4xl mb-4"
							animate={{ y: [0, -5, 0] }}
							transition={{ duration: 2, repeat: Infinity }}
						>
							🌟
						</motion.div>
						<h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
							Best Prices
						</h3>
						<p className="text-white/70">
							Compare prices across multiple providers and get the best deals on premium vehicles
						</p>
					</motion.div>
				</motion.div>

				{/* 3D Car Comparison Section */}
				<motion.div
					className="mt-16"
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1, delay: 1.8 }}
				>
					<motion.h2
						className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 2 }}
					>
						Compare Our Premium Fleet
					</motion.h2>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						{/* Car 1 - Sports Car */}
						<motion.div
							className="relative group"
							initial={{ opacity: 0, x: -50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 1, delay: 2.2 }}
							whileHover={{ scale: 1.02 }}
						>
							<div className="card p-6 bg-gradient-to-br from-red-900/20 to-orange-900/20 border-red-500/30 hover:border-red-400/50 transition-all duration-500">
								{/* 3D Car Container */}
								<motion.div
									className="relative h-48 mb-6 perspective-1000"
									whileHover={{ rotateY: 15, rotateX: 5 }}
									transition={{ duration: 0.6 }}
								>
									<motion.div
										className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-500 to-orange-500 rounded-2xl shadow-2xl transform-gpu"
										animate={{ 
											boxShadow: [
												"0 20px 40px rgba(239, 68, 68, 0.3)",
												"0 25px 50px rgba(251, 146, 60, 0.4)",
												"0 20px 40px rgba(239, 68, 68, 0.3)"
											]
										}}
										transition={{ duration: 2, repeat: Infinity }}
									>
										{/* Car Body */}
										<div className="absolute inset-4 bg-gradient-to-r from-red-700 to-red-600 rounded-xl">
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
											<motion.div
												className="absolute bottom-1/2 -right-1 w-3 h-2 bg-yellow-300 rounded-full"
												animate={{ opacity: [0.5, 1, 0.5] }}
												transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
											/>
										</div>
										{/* Shine effect */}
										<motion.div
											className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl"
											animate={{ x: ["-100%", "100%"] }}
											transition={{ duration: 3, repeat: Infinity, delay: 1 }}
										/>
									</motion.div>
								</motion.div>

								<div className="text-center">
									<h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
										Sports Car
									</h3>
									<p className="text-white/70 mb-4">Porsche 911 Turbo S</p>
									<div className="grid grid-cols-2 gap-4 text-sm">
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-red-400 font-bold">0-60 mph</div>
											<div className="text-white">2.6s</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-red-400 font-bold">Top Speed</div>
											<div className="text-white">205 mph</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-red-400 font-bold">Price/Day</div>
											<div className="text-white">$299</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-red-400 font-bold">Rating</div>
											<div className="text-white">4.9★</div>
										</div>
									</div>
								</div>
							</div>
						</motion.div>

						{/* Car 2 - Luxury SUV */}
						<motion.div
							className="relative group"
							initial={{ opacity: 0, y: 50 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 1, delay: 2.4 }}
							whileHover={{ scale: 1.02 }}
						>
							<div className="card p-6 bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border-blue-500/30 hover:border-blue-400/50 transition-all duration-500">
								{/* 3D Car Container */}
								<motion.div
									className="relative h-48 mb-6 perspective-1000"
									whileHover={{ rotateY: -15, rotateX: 5 }}
									transition={{ duration: 0.6 }}
								>
									<motion.div
										className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-500 rounded-2xl shadow-2xl transform-gpu"
										animate={{ 
											boxShadow: [
												"0 20px 40px rgba(59, 130, 246, 0.3)",
												"0 25px 50px rgba(99, 102, 241, 0.4)",
												"0 20px 40px rgba(59, 130, 246, 0.3)"
											]
										}}
										transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
									>
										{/* SUV Body - Taller */}
										<div className="absolute inset-4 bg-gradient-to-r from-blue-700 to-blue-600 rounded-xl">
											{/* Windows */}
											<div className="absolute top-1 left-6 w-12 h-8 bg-cyan-200/60 rounded-sm" />
											<div className="absolute top-1 right-6 w-12 h-8 bg-cyan-200/60 rounded-sm" />
											{/* Larger Wheels for SUV */}
											<motion.div
												className="absolute bottom-1 left-4 w-8 h-8 bg-gray-800 rounded-full border-2 border-gray-600"
												animate={{ rotate: -360 }}
												transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
											/>
											<motion.div
												className="absolute bottom-1 right-4 w-8 h-8 bg-gray-800 rounded-full border-2 border-gray-600"
												animate={{ rotate: -360 }}
												transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
											/>
											{/* LED Headlights */}
											<motion.div
												className="absolute top-1/2 -right-1 w-4 h-3 bg-blue-200 rounded-sm"
												animate={{ opacity: [0.6, 1, 0.6] }}
												transition={{ duration: 1.2, repeat: Infinity }}
											/>
										</div>
										{/* Shine effect */}
										<motion.div
											className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl"
											animate={{ x: ["-100%", "100%"] }}
											transition={{ duration: 3, repeat: Infinity, delay: 2 }}
										/>
									</motion.div>
								</motion.div>

								<div className="text-center">
									<h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
										Luxury SUV
									</h3>
									<p className="text-white/70 mb-4">BMW X7 M50i</p>
									<div className="grid grid-cols-2 gap-4 text-sm">
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-blue-400 font-bold">0-60 mph</div>
											<div className="text-white">4.1s</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-blue-400 font-bold">Seats</div>
											<div className="text-white">7 People</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-blue-400 font-bold">Price/Day</div>
											<div className="text-white">$199</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-blue-400 font-bold">Rating</div>
											<div className="text-white">4.8★</div>
										</div>
									</div>
								</div>
							</div>
						</motion.div>

						{/* Car 3 - Electric Sedan */}
						<motion.div
							className="relative group"
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 1, delay: 2.6 }}
							whileHover={{ scale: 1.02 }}
						>
							<div className="card p-6 bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-500/30 hover:border-green-400/50 transition-all duration-500">
								{/* 3D Car Container */}
								<motion.div
									className="relative h-48 mb-6 perspective-1000"
									whileHover={{ rotateY: 10, rotateX: -5 }}
									transition={{ duration: 0.6 }}
								>
									<motion.div
										className="absolute inset-0 bg-gradient-to-br from-green-600 via-emerald-500 to-teal-500 rounded-2xl shadow-2xl transform-gpu"
										animate={{ 
											boxShadow: [
												"0 20px 40px rgba(34, 197, 94, 0.3)",
												"0 25px 50px rgba(16, 185, 129, 0.4)",
												"0 20px 40px rgba(34, 197, 94, 0.3)"
											]
										}}
										transition={{ duration: 2, repeat: Infinity, delay: 1 }}
									>
										{/* Sedan Body - Sleek */}
										<div className="absolute inset-4 bg-gradient-to-r from-green-700 to-emerald-600 rounded-xl">
											{/* Windows */}
											<div className="absolute top-2 left-6 w-14 h-5 bg-cyan-200/60 rounded-sm" />
											<div className="absolute top-2 right-6 w-14 h-5 bg-cyan-200/60 rounded-sm" />
											{/* Wheels */}
											<motion.div
												className="absolute bottom-2 left-4 w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-600"
												animate={{ rotate: 360 }}
												transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
											/>
											<motion.div
												className="absolute bottom-2 right-4 w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-600"
												animate={{ rotate: 360 }}
												transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
											/>
											{/* Electric charging indicator */}
											<motion.div
												className="absolute top-1 left-1 w-2 h-2 bg-green-300 rounded-full"
												animate={{ 
													scale: [1, 1.5, 1],
													opacity: [0.5, 1, 0.5]
												}}
												transition={{ duration: 1.5, repeat: Infinity }}
											/>
											{/* LED Strip */}
											<motion.div
												className="absolute top-1/2 -right-1 w-5 h-1 bg-green-300 rounded-full"
												animate={{ opacity: [0.3, 1, 0.3] }}
												transition={{ duration: 0.8, repeat: Infinity }}
											/>
										</div>
										{/* Shine effect */}
										<motion.div
											className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl"
											animate={{ x: ["-100%", "100%"] }}
											transition={{ duration: 3, repeat: Infinity, delay: 3 }}
										/>
									</motion.div>
								</motion.div>

								<div className="text-center">
									<h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
										Electric Sedan
									</h3>
									<p className="text-white/70 mb-4">Tesla Model S Plaid</p>
									<div className="grid grid-cols-2 gap-4 text-sm">
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-green-400 font-bold">0-60 mph</div>
											<div className="text-white">1.9s</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-green-400 font-bold">Range</div>
											<div className="text-white">405 mi</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-green-400 font-bold">Price/Day</div>
											<div className="text-white">$249</div>
										</div>
										<div className="bg-white/5 rounded-lg p-3">
											<div className="text-green-400 font-bold">Rating</div>
											<div className="text-white">4.9★</div>
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					</div>

					{/* Interactive Comparison Button */}
					<motion.div
						className="text-center mt-12"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 3 }}
					>
						<motion.button
							className="btn-primary text-lg px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg"
							whileHover={{ 
								scale: 1.05,
								boxShadow: "0 20px 40px rgba(147, 51, 234, 0.3)"
							}}
							whileTap={{ scale: 0.95 }}
							onClick={() => {
								// Add comparison logic here
								alert("Compare feature coming soon! Choose your perfect ride.");
							}}
						>
							Compare All Features
						</motion.button>
					</motion.div>
				</motion.div>

				{/* Stats Section */}
				<motion.div
					className="mt-16 card p-8 bg-gradient-to-r from-purple-900/20 to-blue-900/20"
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1, delay: 3.5 }}
				>
					<div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
						<motion.div
							whileHover={{ scale: 1.1 }}
						>
							<motion.div
								className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
								animate={{ opacity: [0.7, 1, 0.7] }}
								transition={{ duration: 2, repeat: Infinity }}
							>
								500+
							</motion.div>
							<div className="text-white/70 mt-1">Premium Cars</div>
						</motion.div>
						<motion.div
							whileHover={{ scale: 1.1 }}
						>
							<motion.div
								className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent"
								animate={{ opacity: [0.7, 1, 0.7] }}
								transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
							>
								50+
							</motion.div>
							<div className="text-white/70 mt-1">Cities</div>
						</motion.div>
						<motion.div
							whileHover={{ scale: 1.1 }}
						>
							<motion.div
								className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
								animate={{ opacity: [0.7, 1, 0.7] }}
								transition={{ duration: 2, repeat: Infinity, delay: 1 }}
							>
								10K+
							</motion.div>
							<div className="text-white/70 mt-1">Happy Customers</div>
						</motion.div>
						<motion.div
							whileHover={{ scale: 1.1 }}
						>
							<motion.div
								className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
								animate={{ opacity: [0.7, 1, 0.7] }}
								transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
							>
								4.9★
							</motion.div>
							<div className="text-white/70 mt-1">Average Rating</div>
						</motion.div>
					</div>
				</motion.div>

				{/* Quick search preview */}
				<motion.div
					className="mt-12 text-center"
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1, delay: 1.2 }}
				>
					<motion.div
						whileHover={{ scale: 1.02 }}
						className="inline-block"
					>
						<button 
							onClick={handleSearchClick}
							className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600/20 to-blue-600/20 border border-white/20 px-6 py-3 text-white/90 backdrop-blur-sm hover:bg-gradient-to-r hover:from-emerald-600/30 hover:to-blue-600/30 transition-all duration-300"
						>
							<span>🔍</span>
							Start searching for cars
							<motion.span
								animate={{ x: [0, 5, 0] }}
								transition={{ duration: 2, repeat: Infinity }}
							>
								→
							</motion.span>
						</button>
					</motion.div>
				</motion.div>
			</div>
		</main>
	);
}
