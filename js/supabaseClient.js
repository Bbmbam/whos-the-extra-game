// แทนที่ค่าด้วย Project URL และ Anon Key จาก Supabase Dashboard ของคุณ
const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

let supabaseClient = null;

try {
    if (window.supabase && SUPABASE_URL !== 'YOUR_SUPABASE_URL_HERE') {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log("Supabase connected successfully.");
    } else {
        console.warn("Supabase credentials not set. Running in Local Storage / Mock Mode.");
    }
} catch (error) {
    console.error("Failed to initialize Supabase:", error);
}

export { supabaseClient };
