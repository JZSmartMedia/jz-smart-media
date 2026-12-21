import { createClient } from '@supabase/supabase-js';

// The client is created on first use, not on import.
//
// createClient() throws 'supabaseUrl is required.' when the env vars are
// missing. Building it at module scope meant that throw happened at import
// time, and `next build` imports every route handler, so one unset variable
// failed the entire build rather than the one request that needed the
// database. That is what broke Preview deployments, which had no Supabase
// vars set while Production did.
//
// Every caller already checks process.env.SUPABASE_URL before touching the
// client, so reaching getClient() without configuration is a real bug and
// still throws, just at the point of use.

let client = null;

function getClient() {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      'Supabase is not configured: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
    );
  }

  client = createClient(url, key);
  return client;
}

// A Proxy keeps every existing call site working unchanged, including
// property access such as supabase.storage as well as supabase.from(...).
const supabase = new Proxy(
  {},
  {
    get(_target, prop) {
      const c = getClient();
      const value = Reflect.get(c, prop, c);
      return typeof value === 'function' ? value.bind(c) : value;
    },
    has(_target, prop) {
      return prop in getClient();
    },
  },
);

export default supabase;
