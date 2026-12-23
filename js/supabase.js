const SUPABASE_URL = "YOUR_PROJECT_URL";
const SUPABASE_KEY = "sb_publishable_IKtDu0P4dS61a8QRx58YDg_El2ARFNp";

window.supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

console.log("Supabase initialised");
