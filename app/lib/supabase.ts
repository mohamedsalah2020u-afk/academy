import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://lvtjnummoxpqbomnnhxn.supabase.co";

const supabaseKey = "sb_publishable_sdywZspXFZDF_5osJj-wPQ_4eztdmW0";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);