"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";

const mainItems = [
 {href:"/",label:"Discover",symbol:"⌕",key:"discover"},
 {href:"/feed",label:"Feed",symbol:"▤",key:"feed"},
 {href:"/inspiration",label:"Inspiration",symbol:"✦",key:"inspiration"},
 {href:"/collections",label:"Collections",symbol:"▦",key:"collections"},
 {href:"/scan",label:"Scan",symbol:"◎",key:"scan"},
 {href:"/spots",label:"Spot Library",symbol:"◈",key:"spots"},
];
const communityItems = [
 {href:"/messages",label:"Messages",symbol:"✉",key:"messages"},
 {href:"/events",label:"Events",symbol:"⌖",key:"events"},
 {href:"/notifications",label:"Notifications",symbol:"♢",key:"notifications"},
 {href:"/profile",label:"Profile",symbol:"◉",key:"profile"},
];
const translations:Record<string,Record<string,string>> = {
 en:{discover:"Discover",feed:"Feed",inspiration:"Inspiration",collections:"Collections",scan:"Scan",spots:"Spot Library",messages:"Messages",events:"Events",notifications:"Notifications",profile:"Profile",main:"Explore",community:"Community",tagline:"THE AUTOMOTIVE COMMUNITY",account:"My account",profileAction:"My profile"},
 nl:{discover:"Ontdekken",feed:"Feed",inspiration:"Inspiratie",collections:"Collecties",scan:"Scannen",spots:"Spotbibliotheek",messages:"Berichten",events:"Evenementen",notifications:"Meldingen",profile:"Profiel",main:"Ontdekken",community:"Community",tagline:"DE AUTOMOTIVE COMMUNITY",account:"Mijn account",profileAction:"Mijn profiel"},
 ja:{discover:"見つける",feed:"フィード",inspiration:"インスピレーション",collections:"コレクション",scan:"スキャン",spots:"スポット",messages:"メッセージ",events:"イベント",notifications:"通知",profile:"プロフィール",main:"探索",community:"コミュニティ",tagline:"自動車コミュニティ",account:"アカウント",profileAction:"プロフィール"},
 fr:{discover:"Découvrir",feed:"Fil",inspiration:"Inspiration",collections:"Collections",scan:"Scanner",spots:"Mes véhicules",messages:"Messages",events:"Événements",notifications:"Notifications",profile:"Profil",main:"Explorer",community:"Communauté",tagline:"LA COMMUNAUTÉ AUTOMOBILE",account:"Mon compte",profileAction:"Mon profil"},
 de:{discover:"Entdecken",feed:"Feed",inspiration:"Inspiration",collections:"Sammlungen",scan:"Scannen",spots:"Spot-Bibliothek",messages:"Nachrichten",events:"Events",notifications:"Mitteilungen",profile:"Profil",main:"Entdecken",community:"Community",tagline:"DIE AUTOMOBIL-COMMUNITY",account:"Mein Konto",profileAction:"Mein Profil"},
 es:{discover:"Explorar",feed:"Feed",inspiration:"Inspiración",collections:"Colecciones",scan:"Escanear",spots:"Vehículos",messages:"Mensajes",events:"Eventos",notifications:"Avisos",profile:"Perfil",main:"Explorar",community:"Comunidad",tagline:"LA COMUNIDAD DEL MOTOR",account:"Mi cuenta",profileAction:"Mi perfil"},
 pt:{discover:"Explorar",feed:"Feed",inspiration:"Inspiração",collections:"Coleções",scan:"Digitalizar",spots:"Veículos",messages:"Mensagens",events:"Eventos",notifications:"Notificações",profile:"Perfil",main:"Explorar",community:"Comunidade",tagline:"A COMUNIDADE AUTOMOTIVA",account:"Minha conta",profileAction:"Meu perfil"},
 it:{discover:"Scopri",feed:"Feed",inspiration:"Ispirazione",collections:"Raccolte",scan:"Scansiona",spots:"Veicoli salvati",messages:"Messaggi",events:"Eventi",notifications:"Notifiche",profile:"Profilo",main:"Esplora",community:"Community",tagline:"LA COMMUNITY AUTOMOBILISTICA",account:"Il mio account",profileAction:"Il mio profilo"}
};
function Brand(){return <Link href="/" aria-label="CARZARO home" className="carzaro-brand group inline-flex items-center gap-3"><span className="carzaro-brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M8 9H39L27 21H40L9 40L18 25H7L8 9Z" fill="currentColor"/><path d="M13 13H29L21 22H32L14 34L21 26H12L13 13Z" fill="#080B10"/></svg></span><span className="flex flex-col"><span className="text-[25px] font-black italic leading-none tracking-[-.075em] text-white">CAR<span className="carzaro-z">Z</span>ARO<span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--carzaro-accent)]"/></span><span className="mt-1.5 text-[7px] font-bold tracking-[.25em] text-zinc-500">THE AUTOMOTIVE COMMUNITY</span></span></Link>}

export function AppShell({children}:{children:React.ReactNode}){
 const pathname=usePathname();
 const [language,setLanguage]=useState("en");
 const [menuKeys,setMenuKeys]=useState<string[]>(["discover","feed","inspiration","collections","scan","spots","messages","events","notifications","profile"]);
 const [profileAvatar,setProfileAvatar]=useState("");
 const [profileDisplayName,setProfileDisplayName]=useState("");
 useEffect(()=>{try{const p=JSON.parse(localStorage.getItem("carzaro-settings-v1")||"{}");const root=document.documentElement;if(p.accent)root.style.setProperty("--carzaro-accent",p.accent);if(p.background)root.style.setProperty("--carzaro-bg",p.background);if(p.panel)root.style.setProperty("--carzaro-panel",p.panel);root.dataset.carzaroGlow=p.glow===false?"off":"on";root.dataset.carzaroCorners=p.sharp?"sharp":"soft";root.dataset.carzaroCompact=p.compact?"on":"off";setLanguage(localStorage.getItem("carzaro-language")||"en");const savedMenu=JSON.parse(localStorage.getItem("carzaro-navigation-v1")||"null");if(Array.isArray(savedMenu)&&savedMenu.length)setMenuKeys(savedMenu);const profile=JSON.parse(localStorage.getItem("carzaro-profile-v1")||"{}");setProfileAvatar(profile.avatar_url||"");setProfileDisplayName(profile.display_name||"");}catch{}const syncProfile=(event:Event)=>{const p=(event as CustomEvent).detail;if(p){setProfileAvatar(p.avatar_url||"");setProfileDisplayName(p.display_name||"");}};const syncLanguage=()=>setLanguage(localStorage.getItem("carzaro-language")||"en");const syncMenu=()=>{try{const next=JSON.parse(localStorage.getItem("carzaro-navigation-v1")||"null");if(Array.isArray(next))setMenuKeys(next);}catch{}};window.addEventListener("carzaro-profile-updated",syncProfile);window.addEventListener("carzaro-language-changed",syncLanguage);window.addEventListener("carzaro-navigation-changed",syncMenu);const supabase=getSupabase();let authListener:any;if(supabase){supabase.auth.getUser().then(async({data})=>{if(!data.user){setProfileAvatar("");setProfileDisplayName("");return;}const {data:row}=await supabase.from("profiles").select("display_name,avatar_url").eq("id",data.user.id).maybeSingle();setProfileAvatar(row?.avatar_url||"");setProfileDisplayName(row?.display_name||data.user.user_metadata?.display_name||"");});const result=supabase.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_OUT"||!session){setProfileAvatar("");setProfileDisplayName("");}else if(session.user.user_metadata?.display_name){setProfileDisplayName(session.user.user_metadata.display_name);}});authListener=result.data.subscription;}return()=>{window.removeEventListener("carzaro-profile-updated",syncProfile);window.removeEventListener("carzaro-language-changed",syncLanguage);window.removeEventListener("carzaro-navigation-changed",syncMenu);authListener?.unsubscribe();}},[]);
 const t=translations[language]||translations.en;
 const allItems=[...mainItems,...communityItems];const orderedItems=menuKeys.map(key=>allItems.find(item=>item.key===key)).filter((item):item is (typeof mainItems[number]|typeof communityItems[number])=>!!item);const visibleMainItems=orderedItems.filter(item=>mainItems.some(x=>x.key===item.key));const visibleCommunityItems=orderedItems.filter(item=>communityItems.some(x=>x.key===item.key));
 const renderItem=(item:typeof mainItems[number]|typeof communityItems[number])=>{const active=pathname===item.href||(item.href!=="/"&&pathname.startsWith(item.href+"/"));return <Link key={item.href} href={item.href} aria-current={active?"page":undefined} className={"carzaro-nav-item "+(active?"is-active":"")}><span className="carzaro-nav-icon">{item.symbol}</span><span>{t[item.key]||item.label}</span>{active&&<span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--carzaro-accent)] shadow-[0_0_12px_var(--carzaro-accent)]"/>}</Link>};
 const mobileItems=orderedItems.filter(item=>["discover","inspiration","scan","messages","profile","feed","spots","collections","events","notifications"].includes(item.key)).slice(0,5);
 return <div className="carzaro-app min-h-screen text-white lg:flex">
  <aside className="carzaro-sidebar hidden w-[270px] shrink-0 overflow-y-auto px-5 py-7 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
   <Brand/>
   <div className="mt-8 flex items-center justify-between px-3"><span className="text-[9px] font-black uppercase tracking-[.24em] text-zinc-600">{t.main}</span><span className="text-[9px] font-bold text-zinc-700">01 / 02</span></div>
   <nav className="mt-3 space-y-1">{visibleMainItems.map(renderItem)}</nav>
   {visibleCommunityItems.length>0&&<><div className="mt-7 flex items-center justify-between px-3"><span className="text-[9px] font-black uppercase tracking-[.24em] text-zinc-600">{t.community}</span><span className="h-px flex-1 ml-3 bg-white/[.07]"/></div><nav className="mt-3 space-y-1">{visibleCommunityItems.map(renderItem)}</nav></>}
   <Link href="/scan" className="mt-auto block overflow-hidden rounded-2xl border border-[var(--carzaro-accent)]/30 bg-gradient-to-br from-[var(--carzaro-accent)]/20 via-white/[.035] to-transparent p-4 shadow-xl transition hover:-translate-y-1 hover:border-[var(--carzaro-accent)]/60"><div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--carzaro-accent)]/30 bg-[var(--carzaro-accent)]/10 text-lg text-[var(--carzaro-accent)]">◎</div><p className="text-xs font-black tracking-wide">SCAN A VEHICLE</p><p className="mt-1.5 text-[10px] leading-5 text-zinc-500">Identify cars, motorcycles and mopeds.</p><span className="mt-3 inline-flex items-center gap-2 text-[10px] font-black text-[var(--carzaro-accent)]">OPEN SCANNER ↗</span></Link>
   <div className="mt-4 flex items-center justify-between px-1"><span className="text-[9px] font-semibold tracking-[.18em] text-zinc-700">CARZARO © 2026</span><Link href="/settings" className="text-[10px] font-bold text-zinc-500 hover:text-white">SETTINGS ↗</Link></div>
  </aside>
  <div className="min-w-0 flex-1 pb-24 lg:pb-0">
   <header className="carzaro-topbar sticky top-0 z-20 flex h-[72px] items-center justify-between px-5 sm:px-8 lg:px-10"><div className="lg:hidden"><Brand/></div><div className="hidden items-center gap-2 lg:flex"><span className="h-1.5 w-1.5 rounded-full bg-[var(--carzaro-accent)] shadow-[0_0_10px_var(--carzaro-accent)]"/><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">{t.tagline}</p></div><div className="ml-auto flex items-center gap-2 sm:gap-3"><Link href="/notifications" aria-label="Notifications" className="carzaro-top-action"><span>♢</span></Link><Link href="/profile" aria-label={profileDisplayName||t.profileAction} className="carzaro-top-action">{profileAvatar?<img src={profileAvatar} alt="" className="h-6 w-6 rounded-full object-cover"/>:<span>◉</span>}<span className="hidden sm:inline">{t.profileAction}</span></Link><Link href="/account" className="carzaro-account-link"><span className="mr-2 text-[var(--carzaro-accent)]">↗</span>{t.account}</Link></div></header>
   <main className="carzaro-main mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</main>
  </div>
  <nav className="carzaro-mobile-nav fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 px-1 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 lg:hidden">{mobileItems.map(item=>{const active=pathname===item.href||(item.href!=="/"&&pathname.startsWith(item.href+"/"));return <Link key={item.href} href={item.href} aria-current={active?"page":undefined} className={"carzaro-mobile-item "+(active?"is-active":"")}><span className="text-[20px] leading-6">{item.symbol}</span><span>{t[item.key]||item.label}</span></Link>})}</nav>
 </div>;
}
