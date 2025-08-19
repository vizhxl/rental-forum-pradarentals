"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { getSupabase } from "@/lib/supabaseClient";

export default function AuthCallbackPage() {
	const params = useSearchParams();
	useEffect(() => {
		const supabase = getSupabase();
		const code = params.get("code");
		const next = params.get("next") || "/search";
		(async () => {
			try {
				if (code) {
					await supabase.auth.exchangeCodeForSession({ code });
				}
			} finally {
				window.location.replace(next);
			}
		})();
	}, [params]);
	return (
		<div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4">
			<div className="text-white/80">Signing you in...</div>
		</div>
	);
}

