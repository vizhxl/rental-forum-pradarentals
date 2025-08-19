import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string | undefined;

let _client: ReturnType<typeof createClient> | null = null;

export function getSupabase() {
	if (_client) return _client;
	if (!supabaseUrl || !supabaseAnonKey) {
		throw new Error("Supabase URL/Anon key missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in apps/web/.env.local");
	}
	_client = createClient(supabaseUrl, supabaseAnonKey, {
		auth: { persistSession: true, autoRefreshToken: true }
	});
	return _client;
}
