const SUPABASE_URL = "hhttps://gialtiadbkmzezkocgag.supabase.co";
const SUPABASE_KEY = "sb_publishable_IKtDu0P4dS61a8QRx58YDg_El2ARFNp";

if (!window.supabase) {
    console.error("Supabase library failed to load!");
} else {
    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

    console.log("Supabase initialised successfully!");
}
