export interface LocalProfile { email: string; name: string; }
interface SavedProfile extends LocalProfile { salt: number[]; hash: number[]; }
const PROFILE_KEY = 'vaylen-local-accounts';
const SESSION_KEY = 'vaylen-local-session';
const ITERATIONS = 600_000;
type BrowserStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export function createLocalAccounts(local: BrowserStorage, session: BrowserStorage, webCrypto: Crypto) {
  const read = (): SavedProfile[] => {
    try {
      const raw = local.getItem(PROFILE_KEY);
      if (!raw) return [];
      const data: unknown = JSON.parse(raw);
      if (!Array.isArray(data) || data.some(p => !p || typeof p.email !== 'string' || typeof p.name !== 'string' || !Array.isArray(p.salt) || p.salt.length !== 16 || !Array.isArray(p.hash) || p.hash.length !== 32 || [...p.salt,...p.hash].some(n => !Number.isInteger(n) || n < 0 || n > 255))) throw new Error();
      return data;
    } catch { throw new Error('Browser storage is unavailable or local account data is damaged. Check your browser settings.'); }
  };
  const save = (profiles: SavedProfile[]) => { try { local.setItem(PROFILE_KEY, JSON.stringify(profiles)); } catch { throw new Error('Unable to save your local account. Browser storage may be blocked or full.'); } };
  const start = (email: string) => { try { session.setItem(SESSION_KEY, email); } catch { throw new Error('Unable to start a local session. Allow session storage in your browser.'); } };
  const hash = async (password: string, salt: number[]) => {
    if (!webCrypto?.subtle) throw new Error('Local accounts need a secure browser connection with Web Crypto support.');
    const key = await webCrypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    return Array.from(new Uint8Array(await webCrypto.subtle.deriveBits({name:'PBKDF2', salt:new Uint8Array(salt), iterations:ITERATIONS, hash:'SHA-256'},key,256)));
  };
  const publicProfile = (profile: SavedProfile): LocalProfile => ({email:profile.email,name:profile.name});
  const current = (): LocalProfile | null => {
    const profiles = read();
    let email: string | null;
    try { email = session.getItem(SESSION_KEY); } catch { throw new Error('Session storage is unavailable. Check your browser settings.'); }
    const profile = profiles.find(p => p.email === email);
    return profile ? publicProfile(profile) : null;
  };
  const logout = () => { try { session.removeItem(SESSION_KEY); } catch { throw new Error('Unable to clear this local session. Clear this site’s browser data to sign out.'); } };
  return {
    current, logout,
    async register(name: string, email: string, password: string, confirm: string) {
      email=email.trim().toLowerCase();name=name.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254) throw new Error('Enter a valid email address.');
      if (!name || name.length>100) throw new Error('Enter a name of 1–100 characters.');
      if (password.length<12 || password.length>128) throw new Error('Use a password of 12–128 characters.');
      if (password!==confirm) throw new Error('Passwords do not match.');
      if (read().some(p=>p.email===email)) throw new Error('A local account with this email already exists in this browser.');
      if (!webCrypto?.subtle) throw new Error('This browser does not support secure local accounts.');
      const salt=Array.from(webCrypto.getRandomValues(new Uint8Array(16)));
      const profile: SavedProfile={name,email,salt,hash:await hash(password,salt)};
      const previous=read();
      if(previous.some(p=>p.email===email)) throw new Error('A local account with this email already exists in this browser.');
      save([...previous,profile]);
      try { start(email); } catch(error) { save(previous); throw error; }
      return publicProfile(profile);
    },
    async login(email: string,password: string) {
      if(password.length>128) throw new Error('Email or password is incorrect for this browser.');
      const profile=read().find(p=>p.email===email.trim().toLowerCase());
      if(!profile) throw new Error('Email or password is incorrect for this browser.');
      const candidate=await hash(password,profile.salt);
      let difference=0;for(let i=0;i<candidate.length;i++)difference|=candidate[i]^profile.hash[i];
      if(difference) throw new Error('Email or password is incorrect for this browser.');
      start(profile.email);return publicProfile(profile);
    },
    deleteCurrent() { const profile=current();if(!profile) throw new Error('Sign in to the local account you want to delete.');save(read().filter(p=>p.email!==profile.email));logout(); }
  };
}
export function browserAccounts() {
  try { return createLocalAccounts(window.localStorage,window.sessionStorage,window.crypto); }
  catch { throw new Error('Browser storage is unavailable. Allow site storage to use local accounts.'); }
}
