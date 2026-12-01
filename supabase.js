const SUPABASE_URL = "https://qwapudmkivdqdxnvkevu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_eUnWAeF_v9borf-Y27s1qQ_E2qWeArN";

let supabaseClient = null;
try {
  if (typeof supabase !== "undefined" && SUPABASE_ANON_KEY.startsWith("sb_publishable_")) {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log("Supabase connected ✅");
  } else {
    console.warn("Supabase key missing - paste your full sb_publishable_ key in supabase.js");
  }
} catch (e) {
  console.warn("Supabase failed:", e.message);
}