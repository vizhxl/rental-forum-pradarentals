import "../styles/globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<body className="min-h-screen bg-slate-950 text-slate-50 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-600/20 via-slate-900 to-black">
				<div className="fixed inset-0 -z-10 backdrop-blur-md" />
				{children}
			</body>
		</html>
	);
}

