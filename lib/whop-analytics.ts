import {analyticsAllowed, safeAnalyticsPath} from './analytics';

const account = 'biz_HWoT6dd6nGWZ94';
type Pixel = {
 q: unknown[][]; t: number; s: string[]; o: string;
 c: Record<string, boolean>;
 track: (...args: unknown[]) => void;
 setScope: (...accounts: string[]) => void;
 config?: (options: Record<string, boolean>) => void;
};
declare global { interface Window { whop?: Pixel } }
const options = {forms:false, urlIdentity:false, iframes:false, sc:false, autoPage:false, links:true};

// Whop reads the page URL itself. Do not load or send on private/unknown URLs.
export function whopPageAllowed(href: string) {
 const url = new URL(href);
 return safeAnalyticsPath(url.pathname) !== '/other' && (!url.hash || /^#[a-z0-9-]{1,60}$/.test(url.hash)) &&
  [...url.searchParams].every(([key,value]) =>
   (key === 'product' ? ['academy','quote-workshop','drayage-workshop'].includes(value) : /^(utm_(source|medium|campaign|term|content)|gclid|fbclid|msclkid|a|whop_verify)$/.test(key)) &&
   value.length <= 250 && !/[@\s]/.test(value));
}

export function trackWhopPage() {
 if(!analyticsAllowed() || !whopPageAllowed(location.href)) {
  window.whop?.setScope();
  window.whop?.config?.({...options,links:false});
  return;
 }
 if(!window.whop) {
  const pixel: Pixel = {
   q:[], t:Date.now(), s:[], o:'https://t.whop.tw', c:options,
   track(...args) {pixel.q.push([Date.now(),...args]);},
   setScope(...accounts) {pixel.s=accounts;pixel.q.push([Date.now(),'setScope',...accounts]);}
  };
  window.whop=pixel;
  const script=document.createElement('script');
  script.id='fs-whop-pixel';script.async=true;script.src=pixel.o+'/s.js';
  document.head.appendChild(script);
 }
 window.whop.config?.(options);
 window.whop.setScope(account);
 window.whop.track('page');
}

export function trackWhopLead() {
 if(analyticsAllowed() && whopPageAllowed(location.href)) window.whop?.track('lead');
}

export function clearWhopTracking() {
 const loaded=!!window.whop;
 window.whop?.setScope();
 window.whop?.config?.({...options,links:false});
 if(window.whop) window.whop.q.length=0;
 for(const key of ['_wuid','_wuid_link','_wuid_link_seen','_wuid_link_domain','_wfp','_wsc','_wsc_probed_at']) {
  try{localStorage.removeItem(key);}catch{}
 }
 for(const key of ['_wsc_probed','whop_verify','whop_verify_expires_at']) {
  try{sessionStorage.removeItem(key);}catch{}
 }
 for(const name of ['_wuid','_wuid_link','_wpd']) for(const domain of ['',location.hostname,'.'+location.hostname,'.freightskills.com']) {
  document.cookie=`${name}=; Max-Age=0; Path=/; SameSite=Lax${domain?'; Domain='+domain:''}`;
 }
 // Unload vendor listeners and any in-flight initialization after withdrawal.
 if(loaded) location.reload();
}
