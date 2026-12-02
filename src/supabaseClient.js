// ตั้งค่าการเชื่อมต่อ Supabase (แทนที่ด้วย Project URL และ Anon Key ของคุณ)
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
