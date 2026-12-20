"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";

type ProfileData={display_name:string;bio:string;avatar_url:string;background_url:string};
const empty:ProfileData={display_name:"",bio:"",avatar_url:"",background_url:""};

async function imageFile(file:File):Promise<File>{
 return new Promise((resolve,reject)=>{
  if(!file.type.startsWith("image/")){reject(new Error("Kies een afbeeldingsbestand."));return;}
  const reader=new FileReader();
  reader.onerror=()=>reject(new Error("Afbeelding lezen mislukt."));
  reader.onload=()=>{
   const img=new Image();
   img.onerror=()=>reject(new Error("Ongeldige afbeelding."));
   img.onload=()=>{
    const max=1800,scale=Math.min(1,max/Math.max(img.width,img.height));
    const canvas=document.createElement("canvas");canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
    const ctx=canvas.getContext("2d");if(!ctx){reject(new Error("Afbeelding verwerken mislukt."));return;}
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    canvas.toBlob(blob=>blob?resolve(new File([blob],"profile.jpg",{type:"image/jpeg"})):reject(new Error("Afbeelding verwerken mislukt.")),"image/jpeg",.84);
   };
   img.src=String(reader.result);
  };
  reader.readAsDataURL(file);
 });
}

export default function ProfileEditor({postsCount=0,spotsCount=0}:{postsCount?:number;spotsCount?:number}){
 const [profile,setProfile]=useState<ProfileData>(empty),[userId,setUserId]=useState(""),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[message,setMessage]=useState(""),[busyImage,setBusyImage]=useState<"avatar"|"background"|null>(null);
 useEffect(()=>{
  let active=true;const supabase=getSupabase();
  if(!supabase){setMessage("Supabase is nog niet ingesteld.");setLoading(false);return;}
  supabase.auth.getUser().then(async({data,error})=>{
   if(!active)return;
   if(error||!data.user){setMessage("Log in om jouw profiel op al jouw apparaten te bewaren.");setLoading(false);return;}
   const user=data.user;setUserId(user.id);
   const {data:row,error:profileError}=await supabase.from("profiles").select("display_name,bio,avatar_url,background_url").eq("id",user.id).maybeSingle();
   if(!active)return;
   if(profileError){setMessage("Profiel laden mislukt: "+profileError.message+" (code: "+(profileError.code||"onbekend")+")");setLoading(false);return;}
   const next:ProfileData={display_name:row?.display_name||user.user_metadata?.display_name||"",bio:row?.bio||"",avatar_url:row?.avatar_url||"",background_url:row?.background_url||""};
   setProfile(next);window.dispatchEvent(new CustomEvent("carzaro-profile-updated",{detail:next}));setLoading(false);
  });
  const {data:listener}=supabase.auth.onAuthStateChange(()=>{if(active)setMessage("Accountstatus gewijzigd. Herlaad deze pagina om het profiel opnieuw te laden.");});
  return()=>{active=false;listener.subscription.unsubscribe();};
 },[]);
 function change<K extends keyof ProfileData>(key:K,value:ProfileData[K]){setProfile(old=>({...old,[key]:value}));setMessage("");}
 async function uploadImage(kind:"avatar"|"background",file?:File){
  if(!file)return;const supabase=getSupabase();if(!supabase||!userId){setMessage("Log eerst in.");return;}
  setBusyImage(kind);setMessage("");
  try{
   const optimized=await imageFile(file),bucket=kind==="avatar"?"avatars":"profile-backgrounds",path=userId+"/"+kind+"-"+Date.now()+".jpg";
   const {error}=await supabase.storage.from(bucket).upload(path,optimized,{contentType:"image/jpeg",upsert:false,cacheControl:"3600"});
   if(error)throw error;
   const {data}=supabase.storage.from(bucket).getPublicUrl(path);
   change(kind==="avatar"?"avatar_url":"background_url",data.publicUrl);
   setMessage(kind==="avatar"?"Profielfoto klaar. Sla jouw profiel op.":"Achtergrond klaar. Sla jouw profiel op.");
  }catch(e){setMessage(e instanceof Error?e.message:"Afbeelding uploaden mislukt.");}
  finally{setBusyImage(null);}
 }
 async function save(){
  const supabase=getSupabase();if(!supabase||!userId){setMessage("Log eerst in via My account.");return;}
  if(profile.display_name.trim().length<2){setMessage("Jouw display name moet minstens 2 tekens bevatten.");return;}
  setSaving(true);setMessage("");
  try{
   const display_name=profile.display_name.trim();
   const {error:authError}=await supabase.auth.updateUser({data:{display_name}});if(authError)throw authError;
   const {error}=await supabase.from("profiles").upsert({id:userId,display_name,bio:profile.bio.trim(),avatar_url:profile.avatar_url||null,background_url:profile.background_url||null},{onConflict:"id"});
   if(error)throw error;
   const next={...profile,display_name,bio:profile.bio.trim()};setProfile(next);
   try{localStorage.setItem("carzaro-profile-v1",JSON.stringify(next));}catch{}
   window.dispatchEvent(new CustomEvent("carzaro-profile-updated",{detail:next}));
   setMessage("Jouw profiel is opgeslagen en gekoppeld aan jouw account.");
  }catch(e){setMessage(e instanceof Error?e.message:"Opslaan van jouw profiel mislukt.");}
  finally{setSaving(false);}
 }
 if(loading)return <div className="rounded-2xl border border-white/10 bg-[#10141b] p-6 text-sm text-zinc-500">Profiel laden...</div>;
 if(!userId)return <section className="rounded-2xl border border-white/10 bg-[#10141b] p-6"><h2 className="text-xl font-black">Koppel jouw profiel</h2><p className="mt-2 text-sm text-zinc-400">{message}</p><Link href="/account" className="mt-4 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold">Open My account ↗</Link></section>;
 return <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#10141b]">
  <div className="relative h-44 bg-gradient-to-br from-blue-950 via-[#101722] to-[#090c12] sm:h-56">{profile.background_url&&<img src={profile.background_url} alt="Profielachtergrond" className="h-full w-full object-cover"/>}<div className="absolute inset-0 bg-gradient-to-t from-[#10141b] via-black/10 to-black/10"/><label className="absolute right-4 top-4 cursor-pointer rounded-xl border border-white/20 bg-black/65 px-4 py-2.5 text-xs font-bold text-white backdrop-blur"> {busyImage==="background"?"Uploading...":"Change cover photo"}<input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={!!busyImage} onChange={e=>uploadImage("background",e.target.files?.[0])}/></label></div>
  <div className="relative px-5 pb-6 sm:px-7"><div className="-mt-14 flex flex-wrap items-end justify-between gap-4"><div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-[#10141b] bg-[#17243a]">{profile.avatar_url?<img src={profile.avatar_url} alt="Profielfoto" className="h-full w-full object-cover"/>:<span className="flex h-full items-center justify-center text-4xl font-black text-blue-300">{profile.display_name[0]?.toUpperCase()||"C"}</span>}</div><div className="flex gap-3 pb-2 text-center"><div className="rounded-xl border border-white/10 bg-black/25 px-4 py-2"><p className="text-lg font-black">{postsCount}</p><p className="text-[10px] text-zinc-500">Posts</p></div><div className="rounded-xl border border-white/10 bg-black/25 px-4 py-2"><p className="text-lg font-black">{spotsCount}</p><p className="text-[10px] text-zinc-500">Spots</p></div></div></div>
   <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-black tracking-[.2em] text-blue-400">YOUR CARZARO ID</p><h2 className="mt-1 text-2xl font-black">{profile.display_name||"Your profile"}</h2><p className="mt-1 text-xs text-zinc-500">{profile.bio||"Add a bio to tell the community about you."}</p></div><label className="cursor-pointer rounded-xl border border-white/10 px-4 py-2.5 text-xs font-bold text-zinc-300 hover:border-blue-500/40">{busyImage==="avatar"?"Uploading...":"Change profile photo"}<input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={!!busyImage} onChange={e=>uploadImage("avatar",e.target.files?.[0])}/></label></div>
   <div className="mt-6 grid gap-4"><label className="block text-xs font-semibold text-zinc-400">Display name<input value={profile.display_name} maxLength={32} onChange={e=>change("display_name",e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"/></label><label className="block text-xs font-semibold text-zinc-400">Bio<textarea value={profile.bio} maxLength={180} rows={3} onChange={e=>change("bio",e.target.value)} placeholder="Cars, bikes and everything in between." className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"/><span className="mt-1 block text-right text-[10px] text-zinc-600">{profile.bio.length}/180</span></label></div>
   <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-[10px] text-zinc-600">Naam, bio, profielfoto en achtergrond worden bewaard in jouw CARZARO account.</p><button onClick={save} disabled={saving||!!busyImage} className="rounded-xl bg-blue-600 px-6 py-3 text-xs font-black text-white hover:bg-blue-500 disabled:opacity-50">{saving?"Saving...":"Save profile changes ↗"}</button></div>
   {message&&<p role="status" className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/[.07] p-3 text-xs leading-5 text-blue-200">{message}</p>}
  </div>
 </section>;
}
