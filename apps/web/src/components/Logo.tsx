"use client";
import { motion } from "framer-motion";

interface LogoProps {
	size?: "sm" | "md" | "lg";
	className?: string;
}

export function Logo({ size = "md", className = "" }: LogoProps) {
	const sizeClasses = {
		sm: "w-10 h-10 text-sm",
		md: "w-14 h-14 text-lg", 
		lg: "w-20 h-20 text-3xl"
	};

	return (
		<motion.div
			className={`${sizeClasses[size]} ${className} relative flex items-center justify-center`}
			whileHover={{ 
				scale: 1.15,
				rotate: [0, -3, 3, 0]
			}}
			transition={{ duration: 0.4 }}
		>
			{/* Outer ring with animated border */}
			<motion.div
				className="absolute inset-0 rounded-full border-4 border-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 p-[2px]"
				animate={{ rotate: 360 }}
				transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
			>
				<div className="w-full h-full rounded-full bg-slate-900" />
			</motion.div>
			
			{/* Inner glow ring */}
			<motion.div
				className="absolute inset-1 rounded-full bg-gradient-to-br from-purple-600/30 via-blue-600/30 to-indigo-700/30"
				animate={{ 
					boxShadow: [
						"0 0 20px rgba(147, 51, 234, 0.3)",
						"0 0 40px rgba(59, 130, 246, 0.5)",
						"0 0 20px rgba(147, 51, 234, 0.3)"
					]
				}}
				transition={{ duration: 3, repeat: Infinity }}
			/>
			
			{/* Main logo background */}
			<motion.div
				className="absolute inset-2 rounded-full bg-gradient-to-br from-slate-800 via-slate-900 to-black border border-purple-500/20"
				whileHover={{ 
					background: "linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #000000 100%)"
				}}
			/>
			
			{/* PR Letters with enhanced styling */}
			<motion.div
				className="relative z-10 flex items-center justify-center"
				initial={{ opacity: 0, scale: 0.5 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
			>
				<motion.span
					className="font-black bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent tracking-tighter"
					style={{ fontSize: size === "lg" ? "1.5rem" : size === "md" ? "1.125rem" : "0.875rem" }}
					whileHover={{ 
						background: "linear-gradient(45deg, #a855f7, #3b82f6, #6366f1, #8b5cf6)",
						scale: 1.1
					}}
				>
					PR
				</motion.span>
			</motion.div>
			
			{/* Animated shine effect */}
			<motion.div
				className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
				animate={{ 
					rotate: [0, 360],
					opacity: [0, 0.5, 0]
				}}
				transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
			/>
			
			{/* Particle effects */}
			<motion.div
				className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full"
				animate={{ 
					scale: [0, 1, 0],
					opacity: [0, 1, 0]
				}}
				transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
			/>
			<motion.div
				className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-purple-400 rounded-full"
				animate={{ 
					scale: [0, 1, 0],
					opacity: [0, 1, 0]
				}}
				transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
			/>
		</motion.div>
	);
}

export function LogoWithText({ className = "" }: { className?: string }) {
	return (
		<motion.div 
			className={`flex items-center gap-3 ${className}`}
			initial={{ opacity: 0, x: -20 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.8 }}
		>
			<Logo size="lg" />
			<motion.div
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, delay: 0.3 }}
			>
				<motion.h1 
					className="text-3xl font-black bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent"
					whileHover={{ scale: 1.05 }}
				>
					PradaRentals
				</motion.h1>
				<motion.p 
					className="text-sm text-white/70 -mt-1"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.6 }}
				>
					Premium Car Rentals
				</motion.p>
			</motion.div>
		</motion.div>
	);
}
