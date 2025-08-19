"use client";
import { useState } from "react";
import { getSupabase } from "@/lib/supabaseClient";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [sent, setSent] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function onEmailLogin(e: React.FormEvent) {
		e.preventDefault();
		try {
			setLoading(true);
			setError(null);
			const supabase = getSupabase();
			const { error } = await supabase.auth.signInWithOtp({
				email,
				options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/search` }
			});
			if (error) setError(error.message);
			else setSent(true);
		} catch (err: any) {
			setError(err?.message ?? "Missing configuration");
		} finally {
			setLoading(false);
		}
	}

	async function onGoogle() {
		try {
			setLoading(true);
			const supabase = getSupabase();
			const { error } = await supabase.auth.signInWithOAuth({
				provider: "google",
				options: { redirectTo: `${window.location.origin}/auth/callback?next=/search` }
			});
			if (error) setError(error.message);
		} catch (err: any) {
			setError(err?.message ?? "Missing configuration");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4">
			<div className="card w-full p-6 backdrop-blur">
				<h1 className="text-2xl font-bold">Welcome back</h1>
				<p className="mt-1 text-white/70">Login to continue to search cars</p>
				<form onSubmit={onEmailLogin} className="mt-6 space-y-3">
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="you@example.com"
						className="w-full rounded-md bg-white/10 px-3 py-2"
						required
					/>
					<button className="btn-primary w-full" disabled={loading}>
						{loading ? "Sending..." : "Send magic link"}
					</button>
					{sent && <div className="text-sm text-green-400">Check your email for the sign-in link.</div>}
					{error && <div className="text-sm text-red-400">{error}</div>}
				</form>
				<div className="mt-4">
					<button onClick={onGoogle} className="w-full rounded-md border bg-white/10 px-3 py-2 hover:bg-white/15">Continue with Google</button>
				</div>
				<p className="mt-4 text-center text-sm text-white/70">
					No account? <a className="underline" href="/auth/register">Register</a>
				</p>
			</div>
		</div>
	);
}
