import {Streak140,StreakPage140,Market140,Support140} from './Vexa140';
import {Headphones,Sparkles,Crown,MessageSquarePlus} from 'lucide-react';
import {Splash130,Live130,Achievements130,Community130} from './Vexa130';
import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import type {CSSProperties} from 'react';
import type {Session} from '@supabase/supabase-js';
import {MessageCircle,Users,Search,UserRound,ArrowLeft,LogOut,Settings,Share2,Pin,Archive,ArchiveRestore,MoreVertical,Trash2,PhoneCall,ChevronRight} from 'lucide-react';
import {supabase,configured} from './supabase';
import Calls from './Calls';
import EnhancedChat from './EnhancedChat';
import Groups from './Groups';
import {VexaSettings,VexaAds} from './VexaFeatures';
import {VexaIdentity,VexaJoined,VexaTagEditor} from './Vexa92_Profile';
import {VexaPrivacySettings,VexaProfileQR,VexaQRFind,useVexaPresenceHeartbeat,VexaPublicPresence} from './Vexa102_Privacy';
import {Vexa102ProfileCard} from './Vexa102_ProfileCard';
import type {Profile,FriendRequest} from './supabase';
import Vexa11Hub from './Vexa11Hub';
import Vexa12Settings,{applyVexaTheme} from './Vexa12Settings';
import Vexa14CallHistory from './Vexa14CallHistory';
import VexaAvatarCropper from './VexaAvatarCropper';
import VexaAI from './VexaAI';
import VexaPlus,{VexaAdmin,usePlusStatus} from './VexaPlus';
import {RefreshCw, ShieldCheck} from 'lucide-react';
import {useLook,Badge,News,useActive} from './Vexa112';

type Tab='chats'|'find'|'requests'|'profile'|'vexa11'|'calls14'|'ai';
type ChatRow={id:number;sender_id:string;recipient_id:string;body:string|null;created_at:string;read_at?:string|null;deleted_at?:string|null;media_type?:string|null};
const name=(p?:Profile|null)=>p?.display_name?.trim()||p?.username||'Vexa kullanıcısı';
const time=(date:string)=>new Date(date).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
const day=(date:string)=>new Date(date).toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit'});
const short=(s:string,n=55)=>s.length>n?s.slice(0,n-1)+'…':s;
const photo=(p?:Profile|null)=>{const v=p?.avatar_path||'';return /^https:\/\//i.test(v)?v:null};
function Avatar({p,size=43}:{p?:Profile|null;size?:number}){const look=useLook(p?.id);const src=look?.gif||photo(p);return <span className={"avatar v112-frame-"+(look?.frame||"none")} style={{width:size,height:size,flexBasis:size,borderRadius:'50%',overflow:'hidden'}}>{src?<img src={src} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/>:name(p).slice(0,1).toUpperCase()}</span>}
function storageGet(key:string):string[]{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}}
// Android uygulamasi gercek versionName degerini user agent icinde gonderir.
const VEXA_INSTALLED_VERSION=navigator.userAgent.match(/VexaAndroid\/([0-9]+(?:\.[0-9]+)*)/i)?.[1]||null;
const VEXA_RELEASES_API='https://api.github.com/repos/lastshadow1907-creator/vexa-7/releases/latest';
type VexaRelease={tag_name:string;html_url:string;body:string|null;assets:Array<{name:string;browser_download_url:string}>};
function compareVersions(a:string,b:string){
 const parse=(v:string)=>v.replace(/^v/i,'').split('-')[0].split('.').map(x=>Number(x)||0);
 const x=parse(a),y=parse(b);
 for(let i=0;i<Math.max(x.length,y.length);i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)>(y[i]||0)?1:-1;}
 return 0;
}

const welcome26CSS = `
.auth.welcome26{box-sizing:border-box;width:100%;max-width:440px;margin:0 auto;padding:clamp(24px,6vh,60px) 28px 30px;border:0;border-radius:0;background:#101211;color:#f5f7f6;box-shadow:none;min-height:100dvh;height:auto;overflow:visible;animation:welcome26in .25s ease-out}
.welcome26-brand{display:flex;flex-direction:column;align-items:center;gap:9px;margin-bottom:34px}.welcome26-mark{display:none}.welcome26-brand .logo{margin:0;font-size:48px;line-height:1.1;color:#f5f7f6;letter-spacing:-3px}.welcome26-brand small{font-size:10px;letter-spacing:3px;color:#89948e}.auth.welcome26 h1{font-size:28px;line-height:1.2;letter-spacing:-.8px;margin:0 0 8px;color:#f5f7f6}.auth.welcome26 p{color:#a1aaa5;line-height:1.5}.auth.welcome26 form{display:grid;gap:14px;width:100%;margin:22px 0 8px}.auth.welcome26 input{box-sizing:border-box;width:100%;min-height:54px;border-radius:14px;background:#1c211e;border:1px solid #343c37;color:#f5f7f6;padding:14px;font-size:16px}.auth.welcome26 input:focus{outline:2px solid #82c9a3;outline-offset:1px}.auth.welcome26 input::placeholder{color:#929c96}.auth.welcome26 .polish151-password{display:flex;align-items:center;background:#1c211e!important;border:1px solid #343c37!important;border-radius:14px;overflow:hidden}.auth.welcome26 .polish151-password input{border:0!important;background:transparent!important;flex:1;min-width:0}.auth.welcome26 .polish151-password button{background:transparent!important;border:0!important;color:#aab8b0;padding:12px;box-shadow:none}.auth.welcome26 form>button{min-height:54px;border-radius:14px;background:#a1dfbb;color:#102219;font-weight:750;border:0;box-shadow:none}.auth.welcome26 button:disabled{opacity:.55}.auth.welcome26 .link{color:#a1dfbb;background:transparent;min-height:34px;font-size:13px;text-align:center;box-shadow:none}.welcome26-divider{display:flex;align-items:center;gap:12px;color:#89948e;font-size:12px;margin:16px 0}.welcome26-divider:before,.welcome26-divider:after{content:'';height:1px;background:#343c37;flex:1}.auth.welcome26 .vexa-google-login{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:54px;background:#1c211e;color:#f5f7f6;border:1px solid #343c37;border-radius:14px;font-weight:650;box-shadow:none}.welcome26-google{font-size:22px;font-weight:800;color:#4285f4}.welcome26-footer{display:flex;align-items:center;justify-content:center;gap:7px;color:#89948e;font-size:11px;margin-top:24px}.auth.welcome26 .error{color:#ffb4b4}.auth.welcome26 .hint{color:#a1aaa5}.auth.welcome26 button:focus-visible{outline:2px solid #a1dfbb;outline-offset:3px}body:has(.welcome26){background:#101211!important}@keyframes welcome26in{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){.auth.welcome26{animation:none}}@media(max-width:380px){.auth.welcome26{padding:28px 20px}}
`;

export default function App(){
 const [session,setSession]=useState<Session|null>(null),[ready,setReady]=useState(false);
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[username,setUsername]=useState(''),[register,setRegister]=useState(false);
 const [resetMode,setResetMode]=useState(false),[resetNotice,setResetNotice]=useState('');
 const [signupNotice,setSignupNotice]=useState('');
 const [passwordVisible,setPasswordVisible]=useState(false),[recovering,setRecovering]=useState(false),[newPassword,setNewPassword]=useState('');
 const [tab,setTab]=useState<Tab>('chats'),[friends,setFriends]=useState<FriendRequest[]>([]),[profiles,setProfiles]=useState<Profile[]>([]);
 const [selected,setSelected]=useState<Profile|null>(null),[inspect,setInspect]=useState<Profile|null>(null);
 const [filter,setFilter]=useState<'all'|'unread'|'groups'>('all');
 const [profileSection,setProfileSection]=useState('');
 const [callHost150,setCallHost150]=useState<HTMLDivElement|null>(null);
 const [gestureNotice,setGestureNotice]=useState('');
 useEffect(()=>{if(!gestureNotice)return;const t=setTimeout(()=>setGestureNotice(''),2200);return()=>clearTimeout(t)},[gestureNotice]);
 const suppress=useRef(0); const swipeStart=useRef<{x:number;y:number}|null>(null);
 const [newChat,setNewChat]=useState(false),[newChatSearch,setNewChatSearch]=useState(''),[groupCreate,setGroupCreate]=useState(0);
 const [activeGroupId,setActiveGroupId]=useState<string|null>(null);
 const [activeGroup,setActiveGroup]=useState<{id:string;title:string;created_by:string;avatar_url?:string|null;description?:string|null}|null>(null);
 const [search,setSearch]=useState(''),[results,setResults]=useState<Profile[]>([]),[chatSearch,setChatSearch]=useState('');
 const [error,setError]=useState(''),[busy,setBusy]=useState(false),[chatRows,setChatRows]=useState<ChatRow[]>([]);
 const [displayName,setDisplayName]=useState(''),[bio,setBio]=useState(''),[avatarUrl,setAvatarUrl]=useState(''),[coverUrl,setCoverUrl]=useState(''),[saveNotice,setSaveNotice]=useState('');
 const [clearAt,setClearAt]=useState<Record<string,string>>({});
 const [lastRead,setLastRead]=useState<Record<string,string>>({});
 const [archived,setArchived]=useState<string[]>([]),[pinned,setPinned]=useState<string[]>([]),[showArchived,setShowArchived]=useState(false),[menuId,setMenuId]=useState<string|null>(null);
 const [availableUpdate,setAvailableUpdate]=useState<{version:string;url:string;notes:string}|null>(null);
 const [updateDismissed,setUpdateDismissed]=useState(false);
 const uid=session?.user.id;
 const [toast132,setToast132]=useState<{sender:string;text:string}|null>(null);
 const openPeer132=useRef<string|null>(null);openPeer132.current=selected?.id||null;
 useEffect(()=>{if(!toast132)return;const t=setTimeout(()=>setToast132(null),4500);return()=>clearTimeout(t)},[toast132]);
 useEffect(()=>{if(!uid)return;setToast132(null);const ch=supabase.channel('vexa132-toast-'+uid).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:`recipient_id=eq.${uid}`},({new:row})=>{if(document.visibilityState==='visible'&&row.sender_id!==openPeer132.current&&!row.deleted_at)setToast132({sender:row.sender_id,text:'Yeni mesaj geldi'})}).subscribe();return()=>{void supabase.removeChannel(ch)}},[uid]);
 const {status:adminStatus}=usePlusStatus();
 const look=useLook(uid);const active=useActive(uid);
 useEffect(()=>{
  if(!VEXA_INSTALLED_VERSION)return;
  let active=true;
  const check=async()=>{
   try{
    const response=await fetch(VEXA_RELEASES_API,{headers:{Accept:'application/vnd.github+json'},cache:'no-store'});
    if(!response.ok)throw new Error('GitHub Releases: '+response.status);
    const release=(await response.json()) as VexaRelease;
    const apk=release.assets?.find(asset=>/\.apk$/i.test(asset.name));
    if(!active)return;
    if(apk&&compareVersions(release.tag_name,VEXA_INSTALLED_VERSION)>0){
     setUpdateDismissed(localStorage.getItem('vexa-update-dismissed-'+VEXA_INSTALLED_VERSION)===release.tag_name);
     setAvailableUpdate({version:release.tag_name,url:apk.browser_download_url,notes:(release.body||'').slice(0,250)});
    }else{setAvailableUpdate(null);setUpdateDismissed(false);}
   }catch(e){console.warn('Vexa guncelleme kontrolu:',e);}
  };
  void check();
  return()=>{active=false};
 },[]);
 useVexaPresenceHeartbeat(uid);
 useEffect(()=>{if(!uid)return;try{const t=JSON.parse(localStorage.getItem('vexa12-theme-'+uid)||'{}');applyVexaTheme(t.color||'emerald',t.mode==='light'?'light':'dark');document.documentElement.dataset.vexaWallpaper=t.wallpaper||'none'}catch{applyVexaTheme('emerald','dark')}},[uid]);
  // Android WebView FCM tokenini, oturum acildiktan sonra kullaniciya bagla.
  useEffect(()=>{
   if(!uid)return;
   let cancelled=false;
   const saveToken=async(token:string)=>{
    if(cancelled||!/^[A-Za-z0-9:_-]{40,4096}$/.test(token))return;
    const {error:e}=await supabase.from('vexa_fcm_tokens').upsert(
     {user_id:uid,token,platform:'android',updated_at:new Date().toISOString()},
     {onConflict:'token'}
    );
    if(e)console.warn('FCM cihaz kaydi:',e.message);
   };
   const onToken=(event:Event)=>{const token=(event as CustomEvent<string>).detail;if(typeof token==='string')void saveToken(token)};
   window.addEventListener('vexa-fcm-token',onToken);
   const cached=sessionStorage.getItem('vexa-fcm-token');if(cached)void saveToken(cached);
   return()=>{cancelled=true;window.removeEventListener('vexa-fcm-token',onToken)};
  },[uid]);
 useEffect(()=>{let active=true;void supabase.auth.getSession().then(({data})=>{if(active){setSession(data.session);setReady(true)}});const {data:{subscription}}=supabase.auth.onAuthStateChange((event,s)=>{if(event==='PASSWORD_RECOVERY')setRecovering(true);setSession(s)});return()=>{active=false;subscription.unsubscribe()}},[]);
 useEffect(()=>{setLastRead(uid?JSON.parse(localStorage.getItem('vexa-lastread-'+uid)||'{}'):{});setSelected(null);setChatRows([]);setClearAt(uid?JSON.parse(localStorage.getItem('vexa-clear-'+uid)||'{}'):{});setArchived(uid?storageGet('vexa-archive-'+uid):[]);setPinned(uid?storageGet('vexa-pin-'+uid):[])},[uid]);
 const load=useCallback(async()=>{if(!uid)return;const f=await supabase.from('friend_requests').select('id,sender_id,recipient_id,status').or(`sender_id.eq.${uid},recipient_id.eq.${uid}`);const ids=[...new Set([uid,...(f.data||[]).map(x=>x.sender_id===uid?x.recipient_id:x.sender_id)])];const p=await supabase.from('profiles').select('id,display_name,bio,avatar_path,username,cover_url').in('id',ids);if(f.error||p.error){setError(f.error?.message||p.error?.message||'Yüklenemedi');return}setFriends(f.data||[]);setProfiles(p.data||[]);const me=(p.data||[]).find(x=>x.id===uid);setDisplayName(me?.display_name||'');setBio(me?.bio||'');setAvatarUrl(photo(me)||'');setCoverUrl(me?.cover_url||'')},[uid]);
 const loadMessages=useCallback(async()=>{if(!uid)return;const {data,error:e}=await supabase.from('messages').select('id,sender_id,recipient_id,body,created_at,read_at,deleted_at,media_type').or(`sender_id.eq.${uid},recipient_id.eq.${uid}`).order('created_at',{ascending:false}).limit(500);if(!e)setChatRows((data||[]) as ChatRow[]);else console.warn('Sohbet özetleri:',e.message)},[uid]);
 useEffect(()=>{void load();void loadMessages()},[load,loadMessages]);
 useEffect(()=>{
  if(!uid)return;
  const id=new URLSearchParams(window.location.search).get('vexa_user');
  if(!id||!(/^[0-9a-f-]{36}$/i.test(id)))return;
  let cancelled=false;
  void supabase.from('profiles').select('id,display_name,bio,avatar_path,username,cover_url').eq('id',id).maybeSingle().then(({data,error:e})=>{
   if(cancelled)return;
   if(e)setError(e.message);else if(data)setInspect(data as Profile);else setError('QR bağlantısındaki profil bulunamadı.');
   window.history.replaceState(null,'',window.location.pathname);
  });
  return()=>{cancelled=true};
 },[uid]);
 useEffect(()=>{if(!uid)return;let profileTimer:ReturnType<typeof setTimeout>|undefined;let messageTimer:ReturnType<typeof setTimeout>|undefined;const refreshProfiles=()=>{clearTimeout(profileTimer);profileTimer=setTimeout(()=>void load(),350)};const refreshMessages=()=>{clearTimeout(messageTimer);messageTimer=setTimeout(()=>void loadMessages(),250)};const ch=supabase.channel('vexa-app-'+uid).on('postgres_changes',{event:'*',schema:'public',table:'friend_requests',filter:`sender_id=eq.${uid}`},refreshProfiles).on('postgres_changes',{event:'*',schema:'public',table:'friend_requests',filter:`recipient_id=eq.${uid}`},refreshProfiles).on('postgres_changes',{event:'*',schema:'public',table:'messages',filter:`sender_id=eq.${uid}`},refreshMessages).on('postgres_changes',{event:'*',schema:'public',table:'messages',filter:`recipient_id=eq.${uid}`},refreshMessages).on('postgres_changes',{event:'UPDATE',schema:'public',table:'profiles'},refreshProfiles).subscribe(status=>{if(status==='SUBSCRIBED'){refreshProfiles();refreshMessages()}});const onFocus=()=>{refreshMessages();refreshProfiles()};window.addEventListener('focus',onFocus);window.addEventListener('online',onFocus);return()=>{clearTimeout(profileTimer);clearTimeout(messageTimer);window.removeEventListener('focus',onFocus);window.removeEventListener('online',onFocus);void supabase.removeChannel(ch)}},[uid,load,loadMessages]);

 useEffect(()=>{
  if(!uid||!selected?.id||tab!=='chats')return;
  const peer=selected.id;
  let cancelled=false;
  const mark=async()=>{
   const now=new Date().toISOString();
   // Unread state is private to the current account and does not reveal read receipts.
   const next={...JSON.parse(localStorage.getItem('vexa-lastread-'+uid)||'{}'),[peer]:now};
   localStorage.setItem('vexa-lastread-'+uid,JSON.stringify(next));
   if(!cancelled)setLastRead(next);
   const {data:privacy}=await supabase.from('vexa101_privacy').select('read_receipts').eq('user_id',uid).maybeSingle();
   if(privacy?.read_receipts===false)return;
   const {error:e}=await supabase.from('messages').update({read_at:now})
    .eq('sender_id',peer).eq('recipient_id',uid).is('read_at',null);
   if(e)console.warn('Okundu bilgisi kaydedilemedi:',e.message);
   if(!cancelled)void loadMessages();
  };
  void mark();
  return()=>{cancelled=true};
 },[uid,selected?.id,tab,loadMessages]);
 async function sendReset(){setResetNotice('');if(!email.includes('@')){setResetNotice('E-posta adresini yaz.');return}setBusy(true);const {error:e}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+window.location.pathname});setBusy(false);setResetNotice(e?e.message:'Bu adrese kayıtlı hesap varsa şifre sıfırlama bağlantısı gönderildi.')}
 async function googleLogin(){
  setError('');setBusy(true);
  try{
   const isAndroid=/VexaAndroid/i.test(navigator.userAgent);
   const redirectTo=isAndroid?'com.vexa.chat://auth/callback':window.location.origin+window.location.pathname;
   const {data,error:e}=await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo,skipBrowserRedirect:true}});
   if(e)throw e;
   if(!data.url)throw new Error('Google giriş adresi oluşturulamadı.');
   window.location.assign(data.url);
  }catch(e){setError((e as Error).message);setBusy(false)}
 }
 async function shareVexa(){
  const url='https://vexa-7.vercel.app/';
  const data={title:'Vexa',text:'Vexa uygulamasına katıl, birlikte mesajlaşalım!',url};
  try{if(navigator.share){await navigator.share(data)}else{await navigator.clipboard.writeText(`${data.text} ${url}`);setSaveNotice('Davet bağlantısı kopyalandı.')}}
  catch(e){if((e as Error).name!=='AbortError')setError('Paylaşım başlatılamadı. Bağlantı: '+url)}
 }
 async function auth(){
  setError('');setSignupNotice('');
  const handle=username.trim().toLowerCase();
  if(register&&!/^[a-z0-9_]{3,20}$/.test(handle)){
   setError('Kullanıcı adı 3–20 karakter olmalı; yalnızca küçük harf, rakam ve _ kullanılabilir.');return;
  }
  setBusy(true);
  try{
   const r=register
    ?await supabase.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:window.location.origin+window.location.pathname,data:{username:handle,display_name:handle}}})
    :await supabase.auth.signInWithPassword({email:email.trim(),password});
   if(r.error)throw r.error;
   if(register&&!r.data.session){setSignupNotice('Kayıt isteğin alındı. E-postana gelen hesap doğrulama bağlantısına tıkla. Spam klasörünü de kontrol et.');setRegister(false);setResetMode(false);setPassword('');}
  }catch(e){
   const message=(e as Error).message;
   const code=(e as {code?:string}).code||'';setError(/invalid_credentials|invalid login credentials/i.test(code+' '+message)?'Mail veya şifreniz yanlış.':/email_not_confirmed|email not confirmed/i.test(code+' '+message)?'Önce e-posta adresinizi doğrulayın.':/over_email_send_rate_limit|rate limit/i.test(code+' '+message)?'Çok fazla deneme yapıldı. Bir süre sonra tekrar deneyin.':/duplicate key|profiles_username_key|kullanıcı adı.*kullanımda/i.test(message)?'Bu kullanıcı adı kullanılıyor. Başka bir ad seç.':'İşlem tamamlanamadı. Bilgilerinizi ve internet bağlantınızı kontrol edin.');
  }finally{setBusy(false)}
 }
 async function findUsers(){if(search.trim().replace(/^#/,'').length<2)return;setBusy(true);setError('');const {data:tags,error:e}=await supabase.from('vexa91_identity').select('user_id,handle,tag_number').ilike('handle',`%${search.trim().replace(/^#/,'').split('#')[0].replace(/[%_]/g,'')}%`).limit(30);if(e)setError(e.message);else{const ids=(tags||[]).filter(t=>!search.includes('#')||String(t.tag_number).padStart(4,'0')===search.split('#')[1]).map(t=>t.user_id as string).filter((id:string)=>id!==uid);const {data,error:profileError}=ids.length?await supabase.from('profiles').select('id,display_name,bio,avatar_path,username,cover_url').in('id',ids):{data:[],error:null};if(profileError)setError(profileError.message);setResults(data||[])}setBusy(false)}
 async function addFriend(id:string){const {error:e}=await supabase.rpc('vexa_send_friend_request',{p_recipient_id:id});if(e)setError(e.message);else await load()}
 async function updateRequest(id:string,accept:boolean){
  if(!uid)return;
  setError('');
  const {data,error:e}=await supabase.from('friend_requests')
   .update({status:accept?'accepted':'rejected'})
   .eq('id',id).eq('recipient_id',uid).eq('status','pending')
   .select('id,status').maybeSingle();
  if(e){setError('İstek güncellenemedi: '+e.message);return}
  if(!data){setError('İstek güncellenmedi. Supabase RLS güncelleme iznini ve isteğin hâlâ beklemede olduğunu kontrol et.');return}
  await load();
 }
 async function saveProfile(){if(!uid||busy)return;setBusy(true);setError('');setSaveNotice('');try{const {data,error:e}=await supabase.from('profiles').update({display_name:displayName.trim(),bio,cover_url:coverUrl.trim()||null}).eq('id',uid).select('id').maybeSingle();if(e)throw e;if(!data)throw new Error('Profil kaydı bulunamadı veya düzenleme iznin yok. Supabase profiles RLS kurallarını kontrol et.');setSaveNotice('Profil değişiklikleri kaydedildi.');await load()}catch(e){setError((e as Error).message)}finally{setBusy(false)}}
 useEffect(()=>{if(!uid)return;let live=true;void supabase.from('vexa_chat_preferences').select('peer_id,pinned,archived,cleared_at').eq('user_id',uid).then(({data,error})=>{if(!live||error||!data)return;setArchived(prev=>{const next=new Set(prev);for(const row of data){if(row.archived)next.add(row.peer_id);else next.delete(row.peer_id)}return [...next]});setPinned(prev=>{const next=new Set(prev);for(const row of data){if(row.pinned)next.add(row.peer_id);else next.delete(row.peer_id)}return [...next]});setClearAt(prev=>{const next={...prev};for(const row of data)if(row.cleared_at)next[row.peer_id]=row.cleared_at;return next})});return()=>{live=false}},[uid]);
 async function saveChatPreference(peerId:string,patch:{pinned?:boolean;archived?:boolean;cleared_at?:string}){if(!uid)return;const {error}=await supabase.from('vexa_chat_preferences').upsert({user_id:uid,peer_id:peerId,...patch},{onConflict:'user_id,peer_id'});if(error)setError('Sohbet ayarı eşitlenemedi: '+error.message)}
 function toggle(kind:'pin'|'archive',id:string){if(!uid)return;const prev=kind==='pin'?pinned:archived;const next=prev.includes(id)?prev.filter(x=>x!==id):[...prev,id];localStorage.setItem('vexa-'+kind+'-'+uid,JSON.stringify(next));if(kind==='pin')setPinned(next);else setArchived(next);void saveChatPreference(id,kind==='pin'?{pinned:next.includes(id)}:{archived:next.includes(id)});setMenuId(null)}
 function clearConversation(peerId:string){if(!uid)return;if(!window.confirm('Bu sohbet geçmişi yalnızca senin hesabında gizlensin mi? Karşı tarafın mesajları silinmez.'))return;const next={...clearAt,[peerId]:new Date().toISOString()};localStorage.setItem('vexa-clear-'+uid,JSON.stringify(next));setClearAt(next);void saveChatPreference(peerId,{cleared_at:next[peerId],archived:false});if(archived.includes(peerId))toggle('archive',peerId);else setMenuId(null);}
 const accepted=useMemo(()=>friends.filter(f=>f.status==='accepted').map(f=>profiles.find(p=>p.id===(f.sender_id===uid?f.recipient_id:f.sender_id))).filter((p):p is Profile=>!!p),[friends,profiles,uid]);
 const summaries=useMemo(()=>{const map=new Map<string,{last:ChatRow|null;unread:number}>();accepted.forEach(p=>map.set(p.id,{last:null,unread:0}));for(const m of chatRows){const id=m.sender_id===uid?m.recipient_id:m.sender_id;if(clearAt[id]&&new Date(m.created_at).getTime()<=new Date(clearAt[id]).getTime())continue;const row=map.get(id);if(!row)continue;if(!row.last)row.last=m;if(m.recipient_id===uid&&!m.deleted_at&&!m.read_at&&(!lastRead[id]||new Date(m.created_at)>new Date(lastRead[id])))row.unread++}return map},[accepted,chatRows,uid,lastRead,clearAt]);
 const ordered=useMemo(()=>accepted.filter(p=>(showArchived?archived.includes(p.id):!archived.includes(p.id)&&!!summaries.get(p.id)?.last)&&name(p).toLocaleLowerCase('tr').includes(chatSearch.toLocaleLowerCase('tr'))).sort((a,b)=>Number(pinned.includes(b.id))-Number(pinned.includes(a.id))||(new Date(summaries.get(b.id)?.last?.created_at||0).getTime()-new Date(summaries.get(a.id)?.last?.created_at||0).getTime())),[accepted,showArchived,archived,chatSearch,pinned,summaries]);
 const updateDialog=availableUpdate&&!updateDismissed&&<div className="vexa102-backdrop" role="presentation" style={{zIndex:9999}}>
   <div className="vexa102-dialog" role="dialog" aria-modal="true" aria-label="Vexa guncellemesi" style={{maxWidth:420,padding:24}}>
    <h2 style={{marginTop:0}}>Vexa güncellemesi mevcut</h2>
    <p>Yeni sürüm: <strong>{availableUpdate.version}</strong></p>
    {availableUpdate.notes&&<p style={{whiteSpace:'pre-wrap',maxHeight:110,overflow:'auto'}}>{availableUpdate.notes}</p>}
    <p style={{fontSize:13,opacity:.75}}>APK telefonun İndirilenler klasörüne kaydedilir. Android yükleme için ayrıca onay ister.</p>
    <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
     <a href={availableUpdate.url} style={{...subtleBtn,background:'var(--accent)',color:'var(--accentText)',textDecoration:'none',fontWeight:700}}>Güncellemeyi indir</a>
     <button type="button" style={subtleBtn} onClick={()=>{if(VEXA_INSTALLED_VERSION)localStorage.setItem('vexa-update-dismissed-'+VEXA_INSTALLED_VERSION,availableUpdate.version);setUpdateDismissed(true)}}>Daha sonra</button>
    </div>
   </div>
  </div>;
 if(!configured)return <main className="auth"><h1>Vexa</h1><p>Önce .env dosyasına Supabase URL ve anon anahtarını ekle.</p></main>;
 if(!ready)return <Splash130/>;
 if(recovering&&session)return <main className="auth polish151-auth"><div className="logo">Vexa<span>●</span></div><h1>Yeni şifre oluştur</h1><form onSubmit={async e=>{e.preventDefault();setBusy(true);setError('');try{const r=await supabase.auth.updateUser({password:newPassword});if(r.error)throw r.error;setRecovering(false);setNewPassword('');}catch{setError('Şifre değiştirilemedi. En az 8 karakterli yeni bir şifre deneyin.')}finally{setBusy(false)}}}><input aria-label="Yeni şifre" type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={e=>setNewPassword(e.target.value)}/><button disabled={busy}>Şifreyi kaydet</button></form>{error&&<p role="alert" className="error">{error}</p>}</main>;
 if(!session)return <><main className="auth polish151-auth welcome26"><style>{welcome26CSS}</style><div className="welcome26-brand"><div className="welcome26-mark"><MessageCircle size={32}/></div><div className="logo">Vexa<span>●</span></div><small>BAĞLANTIDA KAL</small></div><h1>{resetMode?'Şifremi unuttum':register?'Hesap oluştur':'Tekrar hoş geldin'}</h1><p>{resetMode?'Şifre sıfırlama bağlantısını e-postana gönderelim.':register?'Yeni bağlantılar, yeni sohbetler.':'Sohbetlerin seni bekliyor.'}</p>{resetMode?<form onSubmit={e=>{e.preventDefault();void sendReset()}}><input type="email" aria-label="E-posta" autoComplete="email" placeholder="E-posta adresin" value={email} onChange={e=>setEmail(e.target.value)} required/><button disabled={busy}>Sıfırlama bağlantısı gönder</button></form>:<form onSubmit={e=>{e.preventDefault();void auth()}}><input type="email" aria-label="E-posta" autoComplete="email" placeholder="E-posta adresin" value={email} onChange={e=>setEmail(e.target.value)} required/>{register&&<><input type="text" placeholder="Kullanıcı adı (3–20 karakter)" aria-label="Kullanıcı adı" value={username} onChange={e=>setUsername(e.target.value.toLowerCase())} minLength={3} maxLength={20} pattern="[a-z0-9_]{3,20}" title="3–20 karakter: küçük harf, rakam veya alt çizgi" autoComplete="username" required/><small className="hint">Etiketin (#1234 gibi) otomatik ve benzersiz atanır.</small></>}<div className="polish151-password"><input type={passwordVisible?"text":"password"} aria-label="Şifre" placeholder="Şifren" autoComplete={register?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} required minLength={register?6:undefined}/><button type="button" aria-label={passwordVisible?"Şifreyi gizle":"Şifreyi göster"} onClick={()=>setPasswordVisible(v=>!v)}>{passwordVisible?"Gizle":"Göster"}</button></div><button disabled={busy}>{busy?'Lütfen bekle…':register?'Hesap oluştur':'Giriş yap'}</button></form>}<button className="link" onClick={()=>{setResetMode(false);setRegister(resetMode?false:!register);setError('');setResetNotice('');setSignupNotice('')}}>{register||resetMode?'Giriş yap':'Yeni hesap oluştur'}</button>{!register&&!resetMode&&<button className="link" onClick={()=>{setResetMode(true);setRegister(false);setError('');setSignupNotice('')}}>Şifremi unuttum</button>}<div className="welcome26-divider">veya</div><button type="button" className="vexa-google-login" disabled={busy} onClick={()=>void googleLogin()}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15z"/><path fill="#34A853" d="M24 44c5.5 0 10.2-1.8 13.5-4.5l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z"/><path fill="#FBBC05" d="M12.6 27.9a12 12 0 0 1 0-7.8v-5.3H5.8a20 20 0 0 0 0 18.4z"/><path fill="#EA4335" d="M24 11.7c3 0 5.7 1 7.8 3l5.8-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 5.8 14.8l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4z"/></svg> Google ile devam et</button>{signupNotice&&<p role="status" className="hint">{signupNotice}</p>}{resetNotice&&<p role="status" className="hint">{resetNotice}</p>}{error&&<p className="error" role="alert">{error}</p>}{!register&&!resetMode&&<button className="link" disabled={busy} onClick={async()=>{if(!email.includes("@")){setError("E-posta adresinizi girin.");return}setBusy(true);setError("");try{const r=await supabase.auth.resend({type:"signup",email:email.trim(),options:{emailRedirectTo:window.location.origin+window.location.pathname}});if(r.error)throw r.error;setSignupNotice("Hesap onaylama bağlantısı yeniden istendi. Gelen kutunuzu kontrol edin.")}catch{setError("Onay bağlantısı gönderilemedi. Bir süre sonra tekrar deneyin.")}finally{setBusy(false)}}}>Hesap onaylama bağlantısını yeniden gönder</button>}<footer className="welcome26-footer"><ShieldCheck size={15}/> Vexa hesabınla bağlantıda kal.</footer></main>{updateDialog}</>;
 if(session&&active===false)return <main className="auth"><h2>Hesap askıya alındı</h2><p>Vexa yönetimine başvur.</p><button onClick={()=>void supabase.auth.signOut()}>Çıkış yap</button></main>;
 const nav=[{id:'chats',icon:MessageCircle,label:'Sohbetler'},{id:'calls14',icon:PhoneCall,label:'Aramalar'},{id:'ai',icon:Sparkles,label:'Vexa AI'},{id:'find',icon:Search,label:'Kişi Ara'},{id:'requests',icon:Users,label:'İstekler'},{id:'profile',icon:UserRound,label:'Profilim'},{id:'vexa11',icon:Settings,label:'Vexa 11'}] as const;
 const mobileNav=nav.filter(n=>['chats','calls14','ai','find','profile'].includes(n.id));
 const profileLabels150:Record<string,string>={plus:'Vexa Plus',edit:'Profili düzenle',identity:'Kimlik ve QR',settings:'Görünüm ve hesap',privacy:'Gizlilik',more:'Diğer işlemler',live130:'Profil bannerı',ach130:'Başarımlar',streak140:'Sohbet serileri',market140:'Vexa Market',support140:'Destek merkezi',community130:'Community',update130:'Güncelleme',admin130:'Yönetim merkezi'};
 const go=(t:Tab)=>{try{navigator.vibrate?.(8)}catch{}setProfileSection('');setTab(t);setNewChat(false);setSelected(null);setActiveGroupId(null);setActiveGroup(null);setError('');setMenuId(null)};
 return <div className="shell v140-shell neo150" data-tab={tab}><nav className="neo150-rail" aria-label="Ana menü"><div className="neo150-brandmark" aria-label="Vexa">V</div><div className="neo150-rail-items">{mobileNav.map(n=><button key={n.id} aria-label={n.label} title={n.label} aria-current={tab===n.id?'page':undefined} className={tab===n.id?'active':''} onClick={()=>go(n.id)}><n.icon size={23}/><small>{n.label}</small></button>)}</div><button className="neo150-rail-me" aria-label="Profilim" title="Profilim" onClick={()=>go('profile')}><Avatar p={{id:uid!,display_name:displayName,avatar_path:avatarUrl}} size={38}/></button></nav><aside className={'sidebar '+(selected||tab==='chats'&&activeGroupId||tab==='ai'?'chat-open':'')}><div className="sidebar-header"><div className="neo150-wordmark"><span className="neo150-mobile-mark">V</span><div className="logo">Vexa<span>●</span></div></div><span className="edition">15.2</span><button className="neo150-head-avatar" onClick={()=>go('profile')} aria-label="Profilim"><Avatar p={{id:uid!,display_name:displayName,avatar_path:avatarUrl}} size={36}/></button></div><section className="panel-scroll"><div key={tab} className="v132-tab-marker" aria-hidden="true"/>
 {tab==='chats'&&<><News/><div className="vexa91-inbox-head"><div><small className="neo150-eyebrow">MESAJLAR</small><h2>{showArchived?'Arşiv':'Sohbetler'}</h2></div><button className="vexa91-new" onClick={()=>{setNewChatSearch('');setNewChat(true)}}><MessageSquarePlus size={20}/><span>Yeni sohbet</span></button></div><div className="vexa91-search"><Search size={18}/><input aria-label="Sohbetlerde ara" placeholder="Sohbet ara…" value={chatSearch} onChange={e=>setChatSearch(e.target.value)}/></div><button className="vexa91-archive" onClick={()=>setShowArchived(!showArchived)}>{showArchived?<ArchiveRestore size={16}/>:<Archive size={16}/>} {showArchived?'Sohbetlere dön':'Arşiv'} {!showArchived&&archived.length>0&&`(${archived.length})`}</button>{!showArchived&&<div className="v93-filters">{([ ['all','Tümü'],['unread','Okunmamış'],['groups','Gruplar']] as const).map(([id,label])=><button key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div>}{(showArchived||filter!=='groups')&&(ordered.filter(p=>showArchived||filter!=='unread'||!!summaries.get(p.id)?.unread).length?ordered.filter(p=>showArchived||filter!=='unread'||!!summaries.get(p.id)?.unread).map(p=>{const summary=summaries.get(p.id),last=summary?.last;return <div key={p.id} className="v93-swipe" style={{position:'relative',zIndex:menuId===p.id?100:0,touchAction:'pan-y',overflow:'visible'}} onTouchStart={e=>{swipeStart.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchCancel={()=>{swipeStart.current=null}} onTouchEnd={e=>{const start=swipeStart.current;swipeStart.current=null;if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.5)return;suppress.current=Date.now()+500;if(dx>0)toggle('pin',p.id);else setMenuId(p.id)}}><button className={'contact '+(selected?.id===p.id?'selected':'')} onClick={()=>{if(Date.now()<suppress.current)return;setSelected(p);setActiveGroupId(null);setActiveGroup(null);setMenuId(null)}} style={{paddingRight:44}}><Avatar p={p} size={46}/><span style={{flex:1,minWidth:0}}><span style={{display:'flex',justifyContent:'space-between',gap:5,alignItems:'center'}}><strong>{name(p)}</strong><small style={{flexShrink:0,margin:0}}>{last?(Date.now()-new Date(last.created_at).getTime()<86400000?time(last.created_at):day(last.created_at)):''}</small></span><span style={{display:'flex',alignItems:'center',gap:6,marginTop:5}}><small style={{flex:1,minWidth:0,margin:0}}>{last?(last.deleted_at?'Silinen mesaj':last.body?short(last.body.replace(/\n/g,' ')):last.media_type?'📎 Medya':'Mesaj'):p.bio||'Mesajlaşmak için dokun'}</small>{!!summary?.unread&&<span style={unreadStyle}>{summary.unread>99?'99+':summary.unread}</span>}{pinned.includes(p.id)&&<Pin size={13} color="var(--accent)"/>}</span></span></button><button aria-label={`${name(p)} sohbet seçenekleri`} title="Sohbet seçenekleri" onClick={()=>setMenuId(menuId===p.id?null:p.id)} style={{...iconBtn,position:'absolute',right:4,top:14}}><MoreVertical size={19}/></button>{menuId===p.id&&<div style={popupStyle}><button style={popupButton} onClick={()=>toggle('pin',p.id)}><Pin size={16}/>{pinned.includes(p.id)?'Sabitlemeyi kaldır':'Sohbeti sabitle'}</button><button style={popupButton} onClick={()=>toggle('archive',p.id)}><Archive size={16}/>{archived.includes(p.id)?'Arşivden çıkar':'Arşivle'}</button><button style={popupButton} onClick={()=>clearConversation(p.id)}><Trash2 size={16}/>Sohbeti sil (bende)</button><button style={popupButton} onClick={()=>{setInspect(p);setMenuId(null)}}><UserRound size={16}/>Profili görüntüle</button></div>}</div>}):<p className="hint">{showArchived?'Arşivlenmiş sohbet yok.':filter==='unread'?'Okunmamış sohbet yok.':chatSearch?'Aramana uygun sohbet yok.':'Henüz konuşman yok. Yeni sohbet ile başlayabilirsin.'}</p>)}{!showArchived&&filter!=='unread'&&<div className="vexa92-groups-in-chats"><Groups createRequest={groupCreate} mode="list" userId={uid!} profiles={profiles} friendIds={accepted.map(p=>p.id)} activeGroupId={activeGroupId} onSelectGroup={id=>{setActiveGroupId(id);if(id)setSelected(null)}} onSelectGroupData={setActiveGroup}/></div>}{look&&!look.premium&&<VexaAds userId={uid!}/>}</>}

  {tab==='calls14'&&uid&&<div className="vexa16-mobile-history"><Vexa14CallHistory userId={uid} lookupName={id=>name(profiles.find(p=>p.id===id))}/></div>}
 
  {tab==='vexa11'&&uid&&<Vexa11Hub userId={uid} groupId={activeGroupId}/>}
 {tab==='find'&&<><button className="vexa91-archive" onClick={()=>{go('chats');setNewChat(true)}}><ArrowLeft size={17}/> Yeni sohbete dön</button><div className="polish151-pageintro"><small>BAĞLANTI KUR</small><h2>Kişi ara</h2><p>Arkadaşlarını kullanıcı adı veya #etiket ile bul.</p></div><form className="search-form" onSubmit={e=>{e.preventDefault();void findUsers()}}><input placeholder="Kullanıcı#1234 ara" value={search} onChange={e=>setSearch(e.target.value)}/><button disabled={busy}>Ara</button></form><details className="polish151-qr"><summary>QR koduyla bul</summary><VexaQRFind onFound={id=>{void supabase.from('profiles').select('id,display_name,bio,avatar_path,username,cover_url').eq('id',id).maybeSingle().then(({data,error:e})=>{if(e)setError(e.message);else if(data)setInspect(data as Profile);else setError('Bu profil bulunamadı.');})}}/></details>{results.map(p=><div className="contact" key={p.id}><Avatar p={p}/><span className="grow"><strong>{name(p)}</strong><small>{p.bio||p.username||''}</small></span><button className="small" onClick={()=>setInspect(p)}>Profil</button><button className="small" onClick={()=>void addFriend(p.id)}>Ekle</button></div>)}</>}
 {tab==='requests'&&<><h2>Arkadaşlık istekleri</h2>{friends.filter(f=>f.status==='pending').length===0&&<p className="hint">Bekleyen arkadaşlık isteği yok.</p>}{friends.filter(f=>f.status==='pending').map(f=><div className="request" key={f.id}><strong>{name(profiles.find(p=>p.id===(f.sender_id===uid?f.recipient_id:f.sender_id)))}</strong>{f.recipient_id===uid?<div className="request-actions"><button onClick={()=>void updateRequest(f.id,true)}>Kabul et</button><button className="ghost" onClick={()=>void updateRequest(f.id,false)}>Reddet</button></div>:<small>Yanıt bekleniyor</small>}</div>)}</>}
 {tab==='profile'&&<div style={{padding:16,width:'100%',maxWidth:680,margin:'0 auto',display:'flex',flexDirection:'column',gap:14}}>
 {profileSection?<><header style={{display:'flex',alignItems:'center',gap:12}}><button style={iconBtn} onClick={()=>setProfileSection('')} aria-label="Geri"><ArrowLeft size={22}/></button><h2>{profileLabels150[profileSection]||'Profil'}</h2></header>{profileSection==='admin130'&&adminStatus?.admin&&<VexaAdmin/>}{profileSection==='streak140'&&<StreakPage140 friends={accepted.map(p=>({id:p.id,name:name(p)}))}/ >}{profileSection==='market140'&&<Market140/>}{profileSection==='support140'&&<Support140/>}{profileSection==='live130'&&<Live130 userId={uid!} edit/>}{profileSection==='ach130'&&<Achievements130 userId={uid!}/ >}{profileSection==='community130'&&<Community130 userId={uid!}/ >}{profileSection==='update130'&&<section className='v130-section'><h3>Uygulama güncellemesi</h3><p>Kurulu APK: {VEXA_INSTALLED_VERSION||'Web'}</p>{availableUpdate?<><p>{availableUpdate.version}</p><p>{availableUpdate.notes}</p><button onClick={()=>setUpdateDismissed(false)}>Güncellemeyi göster</button></>:<a href='https://github.com/lastshadow1907-creator/vexa-7/releases/latest' target='_blank' rel='noopener noreferrer'>Son APK sürümünü kontrol et</a>}</section>}{profileSection==='plus'&&<VexaPlus/>}
 {profileSection==='edit'&&<details className="vexa13-category" open> <summary><UserRound size={19}/> Profil bilgileri <span>Ad, biyografi ve fotoğraf</span></summary><div className="vexa13-category-body"><label>Görünen ad</label><input value={displayName} maxLength={60} onChange={e=>setDisplayName(e.target.value)}/><label>Hakkımda</label><textarea value={bio} maxLength={300} onChange={e=>setBio(e.target.value)} rows={3}/><VexaAvatarCropper userId={uid!} avatarUrl={avatarUrl} onChange={(url:string)=>{setAvatarUrl(url);void load()}}/><button className="full" disabled={busy} onClick={()=>void saveProfile()}>{busy?'Kaydediliyor…':'Değişiklikleri kaydet'}</button>{saveNotice&&<p role="status" className="hint">{saveNotice}</p>}</div></details>}
 {profileSection==='identity'&&<details className="vexa13-category" open> <summary><Users size={19}/> Kimlik ve QR <span>Etiket, hesap ve QR kod</span></summary><div className="vexa13-category-body"><VexaIdentity userId={uid!}/><VexaJoined userId={uid!}/><VexaTagEditor userId={uid!}/><VexaProfileQR userId={uid!}/></div></details>}
 {profileSection==='settings'&&<details className="vexa13-category" open> <summary><Settings size={19}/> Görünüm ve hesap <span>Temalar, şifre ve oturumlar</span></summary><div className="vexa13-category-body"><Vexa12Settings userId={uid!}/></div></details>}
 {profileSection==='privacy'&&<details className="vexa13-category" open> <summary><Pin size={19}/> Gizlilik ve tercihler <span>Görünürlük ve uygulama ayarları</span></summary><div className="vexa13-category-body"><VexaPrivacySettings userId={uid!}/><VexaSettings userId={uid!}/></div></details>}
 </>:<>
 <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8,padding:'24px 12px',border:'1px solid var(--line)',borderRadius:20,background:'var(--panel2)'}}><Avatar p={{id:uid!,display_name:displayName,avatar_path:avatarUrl}} size={88}/><h2 style={{margin:0}}>{displayName||'Profilim'} <Badge look={look}/></h2><VexaIdentity userId={uid!}/>{bio&&<p style={{textAlign:'center',margin:0}}>{bio}</p>}<button style={subtleBtn} onClick={()=>setProfileSection('edit')}>Profili düzenle</button></div>
 <small className="hint">HESAP</small><div className="v94-profile-menu">{[{id:'identity',label:'Kullanıcı etiketi ve QR',Icon:Users},{id:'privacy',label:'Gizlilik',Icon:Pin},{id:'settings',label:'Ayarlar',Icon:Settings},{id:'plus',label:'Vexa Plus',Icon:Crown}].map(({id,label,Icon})=><button key={id} onClick={()=>setProfileSection(id)}><Icon size={20}/>{label}<ChevronRight size={16}/></button>)}</div>
 <small className="hint">UYGULAMA</small><div className="v94-profile-menu">{[{id:'support140',label:'Yardım ve destek',Icon:Headphones},{id:'update130',label:'Güncellemeler',Icon:RefreshCw},...(adminStatus?.admin?[{id:'admin130',label:'Growth Panel',Icon:ShieldCheck}]:[])].map(({id,label,Icon})=><button key={id} onClick={()=>setProfileSection(id)}><Icon size={20}/>{label}<ChevronRight size={16}/></button>)}<button onClick={()=>void shareVexa()}><Share2 size={20}/> Vexa'yı paylaş <ChevronRight size={16}/></button></div><button className="logout vexa13-logout" onClick={()=>void supabase.auth.signOut()}><LogOut size={18}/> Çıkış yap</button></>}
 </div>}

 {error&&<p className="error">{error}</p>}</section><div className={"mobile-nav vexa16-mobile-nav" + (selected || (tab === "chats" && activeGroupId) ? " hidden-in-chat" : "")}>{mobileNav.map(n=><button key={n.id} aria-current={tab===n.id?'page':undefined} className={tab===n.id||(n.id==='profile'&&['requests','vexa11'].includes(tab))?'active':''} onClick={()=>go(n.id)}><n.icon size={22}/><small>{n.label}</small></button>)}</div></aside>
 <main className={'conversation '+(selected||tab==='chats'&&activeGroupId||tab==='ai'?'show':'')}>{tab==='ai'&&uid?<><header style={{display:"flex",alignItems:"center",flexShrink:0,padding:"6px 12px",background:"var(--panel)"}}><button onClick={()=>go("chats")} aria-label="Sohbetlere dön" style={{display:"flex",alignItems:"center",gap:8,background:"transparent",color:"inherit",padding:8}}><ArrowLeft size={22}/> Sohbetler</button></header><VexaAI /><div className="mobile-nav vexa16-mobile-nav" style={{flexShrink:0}}>{mobileNav.map(n=><button key={n.id} aria-current={tab===n.id?"page":undefined} className={tab===n.id?"active":""} onClick={()=>go(n.id)}><n.icon size={22}/><small>{n.label}</small></button>)}</div></>:tab==='calls14'&&uid?<div className="vexa16-desktop-history"><Vexa14CallHistory userId={uid} lookupName={id=>name(profiles.find(p=>p.id===id))}/></div>:tab==='chats'&&activeGroupId&&uid?<Groups mode="chat" userId={uid} profiles={profiles} friendIds={accepted.map(p=>p.id)} activeGroupId={activeGroupId} activeGroup={activeGroup} onSelectGroup={setActiveGroupId}/>:selected?<><header className="chat-header"><button className="back" onClick={()=>{setSelected(null);void loadMessages()}} aria-label="Geri"><ArrowLeft size={22}/></button><button onClick={()=>setInspect(selected)} style={{display:'flex',alignItems:'center',gap:10,minWidth:0,flex:1,textAlign:'left',background:'transparent',color:'inherit',padding:0}}><Avatar p={selected}/><span style={{minWidth:0}}><strong>{name(selected)}</strong><VexaPublicPresence userId={selected.id}/><Streak140 peerId={selected.id}/></span></button><div className="neo150-header-actions" ref={setCallHost150}/><button onClick={()=>setInspect(selected)} title="Sohbet profili" aria-label="Sohbet profili" style={iconBtn}><MoreVertical size={20}/></button></header><EnhancedChat key={selected.id} userId={uid!} peerId={selected.id} clearedAt={clearAt[selected.id]||null} peerName={name(selected)} forwardFriends={accepted.map(p=>({id:p.id,name:name(p),avatar:photo(p)}))}/></>:<div className="welcome neo150-welcome"><div className="neo150-welcome-orbit"><div className="welcome-icon"><MessageCircle size={48}/></div><span className="neo150-orbit-dot"/></div><small className="neo150-eyebrow">VEXA · NEO</small><h1>Bağlantıda kal.</h1><p>Arkadaşlarınla sohbet et, anlarını paylaş ve birlikte yeni seriler oluştur.</p><button className="neo150-start" onClick={()=>{setNewChatSearch('');setNewChat(true)}}><MessageSquarePlus size={20}/> Yeni sohbet başlat</button></div>}</main>
 
 {uid&&<div className={"call-inbox"+(tab==='chats'&&!activeGroupId&&selected?" call-visible":"")}><Calls actionHost={callHost150} userId={uid} peer={tab==='chats'&&!activeGroupId?selected?.id||null:null} peerName={selected?name(selected):''} lookupName={id=>name(profiles.find(p=>p.id===id))} lookupPhoto={id=>photo(profiles.find(p=>p.id===id))}/></div>}
 {toast132&&<div className='v132-toast' role='status'><MessageCircle size={22}/><button onClick={()=>{const peer=profiles.find(p=>p.id===toast132.sender);if(peer){go('chats');setSelected(peer)}setToast132(null)}}><strong>{name(profiles.find(p=>p.id===toast132.sender))}</strong><small>{toast132.text}</small></button><button aria-label='Bildirimi kapat' onClick={()=>setToast132(null)}>×</button></div>}{gestureNotice&&<div className="v94-toast" role="status">{gestureNotice}</div>}{inspect&&<div role="presentation" onClick={()=>setInspect(null)} className="vexa102-backdrop"><div role="dialog" aria-modal="true" aria-label="Kişi profili" onClick={e=>e.stopPropagation()} className="vexa102-dialog"><Vexa102ProfileCard profile={inspect} selfId={uid!} isFriend={accepted.some(p=>p.id===inspect.id)} onClose={()=>setInspect(null)} onAdd={()=>void addFriend(inspect.id)} onMessage={()=>{setSelected(inspect);setTab('chats');setInspect(null)}}/></div></div>}

 {newChat&&<div className="vexa102-backdrop" onClick={()=>setNewChat(false)}><div className="vexa102-dialog vexa91-picker" role="dialog" aria-modal="true" aria-label="Yeni sohbet" onClick={e=>e.stopPropagation()}><div className="vexa91-inbox-head"><h2>Yeni sohbet</h2><button style={iconBtn} aria-label="Kapat" onClick={()=>setNewChat(false)}>✕</button></div><button className="vexa91-picker-action" onClick={()=>go('find')}><Search size={20}/> Kişi ara / arkadaş ekle</button><button className="vexa91-picker-action" onClick={()=>{setNewChat(false);setShowArchived(false);setGroupCreate(v=>v+1)}}><Users size={20}/> Yeni grup kur</button><input placeholder="Arkadaşlarında ara" aria-label="Arkadaşlarında ara" value={newChatSearch} onChange={e=>setNewChatSearch(e.target.value)}/><small className="hint">Arkadaşların</small>{accepted.filter(p=>name(p).toLocaleLowerCase('tr').includes(newChatSearch.toLocaleLowerCase('tr'))).map(p=><button key={p.id} className="contact" onClick={()=>{setNewChat(false);setShowArchived(false);setSelected(p);setActiveGroupId(null);setActiveGroup(null)}}><Avatar p={p}/><strong>{name(p)}</strong></button>)}{!accepted.length&&<p className="hint">Henüz arkadaşın yok.</p>}</div></div>}
 {updateDialog}
 </div>;
}
const iconBtn:CSSProperties={display:'grid',placeItems:'center',width:36,height:36,borderRadius:10,background:'transparent',color:'var(--muted)',flexShrink:0};
const subtleBtn:CSSProperties={padding:'10px 12px',borderRadius:11,background:'var(--panel2)',color:'var(--text)',textAlign:'left'};
const unreadStyle:CSSProperties={display:'inline-grid',placeItems:'center',minWidth:21,height:21,padding:'0 5px',borderRadius:20,background:'var(--accent)',color:'var(--accentText)',fontSize:11,fontWeight:800};
const popupStyle:CSSProperties={position:'absolute',right:8,top:48,zIndex:30,minWidth:205,padding:6,border:'1px solid var(--line)',borderRadius:13,background:'#213429',boxShadow:'0 12px 35px #0008'};
const popupButton:CSSProperties={display:'flex',alignItems:'center',gap:10,width:'100%',padding:'11px 10px',textAlign:'left',background:'transparent',color:'var(--text)',borderRadius:8};
