(() => {
  "use strict";
  const el = id => document.getElementById(id);
  const status = msg => { el("status").textContent = msg; };
  const editor = el("editor"), payload = el("payload"), consent = el("consent"), save = el("save"), remove = el("remove");
  let access = null, state = "new", busy = false;
  const sample = {framework:"guided-app-builder",client:"Gemini",language:"id",outcome:"unknown",completeness:"excerpt",turns:[{role:"user",text:"Contoh sintetis / synthetic example: replace with your reviewed excerpt."}]};
  async function request(action, data) {
    const response = await fetch("/learning-api/" + action, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),cache:"no-store",credentials:"omit"});
    if (!response.ok) { let msg = "Request failed"; try { msg = (await response.json()).error || msg; } catch {} throw Error(msg); }
    return response.json();
  }
  function preview() {
    const root = el("preview");
    root.replaceChildren();
    try {
      const p = JSON.parse(payload.value);
      if (!Array.isArray(p.turns)) throw Error("Invalid turns");
      const meta = document.createElement("p");
      meta.textContent = [p.framework,p.client,p.model,p.language,p.outcome,p.completeness].filter(Boolean).join(" · ");
      root.append(meta);
      for (const t of p.turns) {
        const box = document.createElement("article"), label = document.createElement("strong"), text = document.createElement("p");
        label.textContent = t.role === "user" ? "Pengguna / User" : t.role === "assistant" ? "AI / Assistant" : "Invalid role";
        text.textContent = String(t.text ?? "");
        box.append(label,text); root.append(box);
      }
      if (p.feedback) { const note=document.createElement("p");note.textContent="Feedback: "+p.feedback;root.append(note); }
    } catch { root.textContent = "JSON belum valid / Invalid JSON"; }
  }
  function controls() {
    save.disabled = busy || !consent.checked || state === "submitted" || state === "deleted";
    remove.disabled = busy;
  }
  function show(result) {
    state = result.state;
    payload.value = JSON.stringify(result.payload,null,2);
    payload.readOnly = state === "submitted";
    consent.checked = false; consent.disabled = state === "submitted";
    save.textContent = "Setujui dan kirim / Approve and submit";
    remove.hidden = false; el("link-hint").hidden = false;
    status(state + " | SHA-256 framework (at capture): " + result.revision + " | expires: " + result.expires_at);
    editor.hidden = false; el("edit-details").open = false; preview(); controls();
  }
  async function load() {
    const fragment = location.hash.slice(1);
    if (!fragment) { payload.value = JSON.stringify(sample,null,2); editor.hidden=false; preview(); controls(); return; }
    const [id,token,...rest] = fragment.split(".");
    if (!id || !token || rest.length) {status("Invalid private link");return;}
    access = {id,token};
    try { show(await request("review",access)); } catch(e) {status(e.message);}
  }
  payload.addEventListener("input", () => { consent.checked=false; preview(); controls(); });
  consent.addEventListener("change",controls);
  save.addEventListener("click",async () => {
    if (busy || !consent.checked || !["new","draft"].includes(state)) return;
    busy=true; controls();
    try {
      const data=JSON.parse(payload.value);
      if (state==="new") {
        const result=await request("prepare",{...data,consent:true});
        const url=new URL(result.review_url);
        if(url.origin!==location.origin)throw Error("Unexpected review origin");
        history.replaceState(null,"",url.hash);
        const [id,token]=url.hash.slice(1).split(".");access={id,token};
        show(await request("review",access));
      } else {
        const result=await request("submit",{...access,consent:true,payload:data});
        show(await request("review",access));
        status("Submitted / Terkirim — expires: "+result.expires_at);
      }
    } catch(e) {status(e.message);} finally {busy=false;controls();}
  });
  remove.addEventListener("click",async () => {
    if(busy || !access || !confirm("Hapus kontribusi ini? / Delete this contribution?"))return;
    busy=true;controls();
    try {await request("delete",access);state="deleted";payload.value="";editor.hidden=true;el("link-hint").hidden=true;history.replaceState(null,"",location.pathname);status("Deleted / Dihapus");}
    catch(e){status(e.message);}finally{busy=false;controls();}
  });
  load();
})();
