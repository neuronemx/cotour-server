"use strict";
const fs=require("node:fs/promises"),path=require("node:path"),os=require("node:os"),{randomUUID}=require("node:crypto");
const VALID_ID=/^[a-zA-Z0-9_-]{1,120}$/,ASSET=/^[0-9a-f-]{36}\.(jpg|png|webp|mp4)$/;
const placements=new Set(["start","course","finish"]);
function createRushSponsors(root){
  const locks=new Map();
  const folder=id=>{if(typeof id!=="string"||!VALID_ID.test(id))throw Object.assign(new Error("Deck inválido"),{status:400});return path.join(root,id);};
  async function read(id){
    try{const data=JSON.parse(await fs.readFile(path.join(folder(id),"config.json"),"utf8"));return Object.fromEntries([...placements].map(k=>[k,(Array.isArray(data[k])?data[k]:[]).filter(x=>ASSET.test(x.file)).map(x=>({file:x.file,type:x.type,name:x.name,url:"/rush-assets/"+encodeURIComponent(id)+"/"+x.file}))]));}
    catch(e){if(e.code==="ENOENT")return {start:[],course:[],finish:[]};throw e;}
  }
  async function lock(id,fn){const prev=locks.get(id)||Promise.resolve();let release;const wait=new Promise(r=>release=r);const chain=prev.then(()=>wait);locks.set(id,chain);await prev;try{return await fn();}finally{release();if(locks.get(id)===chain)locks.delete(id);}}
  // Writes are owner-guarded by server.js. Assets use random filenames and immutable URLs.
  async function replace(id,slot,files){
    if(!placements.has(slot))throw Object.assign(new Error("Espacio inválido"),{status:400});
    return lock(id,async()=>{
      const dir=folder(id),old=await read(id);await fs.mkdir(dir,{recursive:true});
      const created=[];let committed=false;
      try{
        const validated=[];
        for(const file of files){
          const fh=await fs.open(file.path,"r");let head=Buffer.alloc(16);try{await fh.read(head,0,16,0);}finally{await fh.close();}
          let type,ext;
          if(head.subarray(0,3).equals(Buffer.from([255,216,255]))){type="image/jpeg";ext="jpg";}
          else if(head.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))){type="image/png";ext="png";}
          else if(head.toString("ascii",0,4)==="RIFF"&&head.toString("ascii",8,12)==="WEBP"){type="image/webp";ext="webp";}
          else if(head.toString("ascii",4,8)==="ftyp"){type="video/mp4";ext="mp4";}
          if(!type||(type.startsWith("image/")&&file.size>8*1024*1024))throw Object.assign(new Error("Usa JPG, PNG o WebP de hasta 8 MB, o un MP4 de hasta 40 MB."),{status:400});
          if(type.startsWith("image/")){
            const sharp=require("sharp");const meta=await sharp(file.path,{limitInputPixels:24_000_000}).metadata().catch(()=>null);
            if(!meta?.width||!meta?.height||meta.width*meta.height>24_000_000)throw Object.assign(new Error("No se pudo leer la imagen."),{status:400});
          }
          validated.push({file,type,ext});
        }
        if(validated.some(x=>x.type==="video/mp4")&&validated.length!==1)throw Object.assign(new Error("Elige un video o hasta seis imágenes por espacio."),{status:400});
        const media=[];
        for(const {file,type,ext} of validated){
          const name=randomUUID()+"."+ext,full=path.join(dir,name);await fs.copyFile(file.path,full);created.push(full);
          media.push({file:name,type,name:String(file.originalname||"").slice(0,160)});
        }
        const config=Object.fromEntries([...placements].map(k=>[k,(k===slot?media:old[k]||[]).map(({file,type,name})=>({file,type,name}))]));
        const tmp=path.join(dir,"config-"+randomUUID()+".tmp");await fs.writeFile(tmp,JSON.stringify(config));await fs.rename(tmp,path.join(dir,"config.json"));committed=true;
        // Keep old media while an active game may still reference its immutable URL.
        // Clear retired assets after a day; no game needs to hold a sponsor for that long.
        const used=new Set(Object.values(config).flat().map(x=>x.file));
        for(const name of await fs.readdir(dir)){if(ASSET.test(name)&&!used.has(name)){const stat=await fs.stat(path.join(dir,name)).catch(()=>null);if(stat&&Date.now()-stat.mtimeMs>86400000)await fs.unlink(path.join(dir,name)).catch(()=>{});}}
        return read(id);
      }finally{if(!committed)await Promise.all(created.map(f=>fs.unlink(f).catch(()=>{})));}
    });
  }
  function asset(req,res){try{const id=req.params.deckId,file=req.params.file;if(!ASSET.test(file))return res.sendStatus(404);res.set("X-Content-Type-Options","nosniff");return res.sendFile(path.join(folder(id),file),{maxAge:"1d",immutable:true},err=>{if(err&&!res.headersSent)res.sendStatus(404);});}catch{return res.sendStatus(404);}}
  const respond=res=>error=>res.status(error.status||500).json({error:error.status?error.message:"No se pudo guardar la configuración de RUSH."});
  function mount(app,guards,writeGuards,assetGuard){
    const multer=require("multer"),upload=multer({dest:os.tmpdir(),limits:{files:6,fileSize:40*1024*1024,fields:0,parts:7}}).array("media",6);
    app.get("/api/decks/:deckId/rush-sponsors",...guards,async(req,res)=>{try{res.set("Cache-Control","no-store").json(await read(req.params.deckId));}catch(e){respond(res)(e);}});
    app.put("/api/decks/:deckId/rush-sponsors/:slot",...writeGuards,(req,res)=>{
      if(!placements.has(req.params.slot))return res.status(400).json({error:"Espacio inválido"});
      if(Number(req.headers["content-length"])>50*1024*1024)return res.status(413).json({error:"El conjunto de archivos excede 50 MB."});
      upload(req,res,async err=>{
        try{if(err)return res.status(400).json({error:"Archivos no válidos. Hasta seis fotos o un MP4 de 40 MB."});
          if(!req.files?.length)return res.status(400).json({error:"Selecciona tus archivos."});
          res.json(await replace(req.params.deckId,req.params.slot,req.files));
        }catch(e){respond(res)(e);}finally{await Promise.all((req.files||[]).map(f=>fs.unlink(f.path).catch(()=>{})));}
      });
    });
    app.delete("/api/decks/:deckId/rush-sponsors/:slot",...writeGuards,async(req,res)=>{try{res.json(await replace(req.params.deckId,req.params.slot,[]));}catch(e){respond(res)(e);}});
    app.get("/rush-assets/:deckId/:file",assetGuard,asset);
  }
  return {read,replace,mount};
}
module.exports={createRushSponsors};
