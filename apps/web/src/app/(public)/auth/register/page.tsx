"use client";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabaseClient";

export default function RegisterPage() {
	const [email, setEmail] = useState("");
	const [sent, setSent] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		try {
			const supabase = getSupabase();
			supabase.auth.getSession().then(({ data }) => {
				if (data.session) {
					window.location.href = "/search";
				}
			});
		} catch {}
	}, []);

	async function onRegister(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		try {
			const supabase = getSupabase();
			const { error } = await supabase.auth.signInWithOtp({
				email,
				options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/search` }
			});
			if (error) setError(error.message);
			else setSent(true);
		} catch (err: any) {
			setError(err?.message ?? "Missing configuration");
		}
	}

	return (
		<div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4">
			<div className="card w-full p-6 backdrop-blur">
				<h1 className="text-2xl font-bold">Create your account</h1>
				<p className="mt-1 text-white/70">Register to start comparing cars</p>
				<form onSubmit={onRegister} className="mt-6 space-y-3">
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="you@example.com"
						className="w-full rounded-md bg-white/10 px-3 py-2"
						required
					/>
					<button className="btn-primary w-full" type="submit">Send verification link</button>
					{sent && <div className="text-sm text-green-400">Check your email to complete sign up.</div>}
					{error && <div className="text-sm text-red-400">{error}</div>}
				</form>
				<p className="mt-4 text-center text-sm text-white/70">
					Already have an account? <a className="underline" href="/auth/login">Login</a>
				</p>
			</div>
		</div>
	);
}
