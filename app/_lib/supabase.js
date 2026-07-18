import { createClient } from "@supabase/supabase-js";

export function getSupabaseClient() {
	const isBrowser = typeof window !== "undefined";
	const supabaseUrl = isBrowser
		? process.env.NEXT_PUBLIC_SUPABASE_URL
		: process.env.SUPABASE_URL;
	const supabaseKey = isBrowser
		? process.env.NEXT_PUBLIC_SUPABASE_KEY
		: process.env.SUPABASE_KEY;

	if (!supabaseUrl || !supabaseKey) {
		throw new Error(
			"Missing Supabase credentials. Set NEXT_PUBLIC_SUPABASE_URL/NEXT_PUBLIC_SUPABASE_KEY for the browser or SUPABASE_URL/SUPABASE_KEY for the server."
		);
	}

	return createClient(supabaseUrl, supabaseKey);
}
