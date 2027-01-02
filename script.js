
const content = {
  overview: {
    code: "01", label: "KƎƎLO™",
    eyebrow: "KƎƎLO™ / URBYTE",
    title: "Executive operating system",
    intro: "KEELO is an organisation-, industry- and compute-agnostic Executive Operating System delivered as WRSaaS™ (Waste Recovery Software as a Service). C-Suite governs objectives, Director coordinates work and Forge constructs bounded workers and governs execution.",
    summary: "Govern execution from objective to outcome. Authority, persistent organisational state, execution obligations and evidence stay connected.",
    sections: [
      {title:"Persistent state", text:"KEELO retains organisational decisions, current authority, execution status and unresolved obligations across people, sessions and source systems.", bullets:["Canonical organisational context","Versioned decisions and obligations","Recoverable execution state"]},
      {title:"Governed execution", text:"On a governed path, the Core checks current delegated authority before execution and retains the obligation and result.", bullets:["Policy-aware action gates","Deterministic state transitions","Traceable approvals and overrides"]},
      {title:"Evidence integrity", text:"Every governed action is tied to provenance so outcomes can be explained, reconstructed and audited.", bullets:["Evidence lineage","Actor and system attribution","Decision-to-outcome traceability"]},
      {title:"Organisation agnostic", text:"The core does not encode one organisation\'s workflow. Organisation-specific manifests remain outside KEELO Core. Urbyte™ is a domain-specific implementation built on KEELO.", bullets:["Reusable governance primitives","Organisation-scoped configuration","Adapter-driven integrations"]}
    ]
  },
  proofs: {
    code: "02",
    label: "VALUE",
    eyebrow: "KƎƎLO™ / COMMERCIAL VALUE",
    title: "Commercial Value",
    intro: "Set a business objective. KEELO coordinates authorised work, retains execution state and connects observed results to evidence. Apply the operating architecture to cost recovery, operational performance or risk reduction.",
    summary: "Recover value, retain control and verify results from objective to outcome.",
    sections: [
      {title: "Recover value", text: "Govern the work needed to identify avoidable costs and authorise corrective action. Verify realised savings against subsequent evidence rather than relying on estimates.", bullets: ["Identify recovery opportunities", "Measure actual results"]},
      {title: "Retain control", text: "Current delegated authority is checked before each governed action. Outstanding obligations remain visible across interruptions.", bullets: ["Bounded execution authority", "Organisational continuity"]},
      {title: "Verify the outcome", text: "Connect decisions, execution records and observed results. Controlled tests demonstrate these mechanisms within the tested execution paths.", bullets: ["Durable execution receipts", "Evidence for review and audit"]}
    ]
  },
  core: {
    code:"03", label:"ARCHITECTURE",
    eyebrow:"KƎƎLO™ / CORE ARCHITECTURE",
    title:"Core Architecture",
    intro:"C-Suite, Director and Forge operate through an organisation-neutral Core. The engine separates invariant governance from orchestration, connected systems and each organisation’s isolated context.",
    summary:"Four architectural layers separate invariant governance from runtime behaviour, external systems and each organisation's isolated context.",
    sections:[
      {title:"Core",text:"Neutral governance primitives define the invariant semantics KEELO relies on.",bullets:["Identity and authority","State and transitions","Evidence references","Obligations and decisions"]},
      {title:"Runtime",text:"The runtime orchestrates governed operations and advances state using deterministic transition rules.",bullets:["Command orchestration","Concurrency control","Retries and idempotency","Execution receipts"]},
      {title:"Adapter",text:"Adapters are the only boundary through which KEELO communicates with source and execution systems.",bullets:["Typed interfaces","Input normalisation","Output verification","Failure isolation"]},
      {title:"Organisation Instance",text:"Each organisation operates inside an isolated context containing its policies, state and integration bindings.",bullets:["Tenant isolation","Organisation policies","Scoped credentials","Independent state"]}
    ]
  },
  why: {
    code:"04", label:"PURPOSE",
    eyebrow:"KƎƎLO™ / WHY IT EXISTS",
    title:"Why it exists",
    intro:"Organisations make decisions across disconnected systems. KEELO connects objectives, authority, assigned work and evidence of results so commitments do not disappear when people, tools or sessions change.",
    summary:"The organisation retains authority and accountability from objective to outcome.",
    sections:[
      {title:"Continuity",text:"The organisation should retain its operational memory independently of individual operators or vendor interfaces.",bullets:["Durable organisational state","Cross-system continuity","Recoverable context"]},
      {title:"Authority",text:"The Core checks current authority at execution and retains the mandate, scope and evidence behind the action.",bullets:["Role and mandate","Delegation chain","Approval evidence"]},
      {title:"Obligations",text:"Execution obligations remain explicit in persistent state until the observed result is reconciled or the obligation is resolved.",bullets:["Owned obligations","Due-state tracking","Resolution evidence"]},
      {title:"Repeatability",text:"High-value operations can be executed consistently rather than recreated from memory each time.",bullets:["Deterministic pathways","Idempotent commands","Auditable outcomes"]}
    ]
  },
  design: {
    code:"05", label:"DESIGN",
    eyebrow:"KƎƎLO™ / BY DESIGN",
    title:"By Design",
    intro:"KEELO is designed around persistent state, determinism, traceable execution and organisation isolation. Connected systems operate through explicit governance and adapter boundaries.",
    summary:"The operating record survives interruptions. Decisions, authority, obligations and receipts remain available for recovery and reconciliation.",
    sections:[
      {title:"Persistent state",text:"Persistent state retains decisions, current authority, execution obligations and durable receipts across sessions and recoverable interruptions.",bullets:["Durable storage","Explicit lifecycle","Replayable history"]},
      {title:"Evidence lineage",text:"Inputs, decisions, approvals and outputs remain connected by references.",bullets:["Provenance chain","Tamper-evident records","Source attribution"]},
      {title:"Deterministic execution",text:"Equivalent commands against equivalent state resolve through the same governed path.",bullets:["Stable transition rules","Idempotency controls","Predictable failure modes"]},
      {title:"Isolation & concurrency",text:"Organisation boundaries and concurrent updates are treated as first-class correctness concerns.",bullets:["Organisation isolation","Optimistic/explicit locking","Conflict detection"]}
    ]
  },
  boundaries: {
    code:"06", label:"BOUNDARIES",
    eyebrow:"KƎƎLO™ / SYSTEM BOUNDARIES",
    title:"System Boundaries",
    intro:"KEELO does not replace models or the business systems it governs. It retains the governance record and coordinates controlled effects through adapters. Source systems retain domain ownership.",
    summary:"The Core remains organisation-neutral. Organisation-specific mandates, policies and integrations stay outside it.",
    sections:[
      {title:"No raw-source ingestion by default",text:"KEELO references and normalises only the evidence required for governance rather than duplicating entire source datasets.",bullets:["Minimal evidence footprint","Reference over replication","Explicit retention rules"]},
      {title:"Does not replace source systems",text:"CRM, finance, HR, project and operational systems remain authoritative for their native domains.",bullets:["Domain ownership preserved","Source-of-truth boundaries","Adapter contracts"]},
      {title:"No organisation business logic in Core",text:"Organisation-specific rules belong in scoped configuration and policies, not in neutral KEELO primitives.",bullets:["Portable core","Configurable policy","Reduced coupling"]},
      {title:"Adapter-only integration boundary",text:"Governed external effects cross typed adapters. Their observed results can be verified and reconciled, with retries subject to the applicable execution contract.",bullets:["Controlled side effects","Integration observability","Failure containment"]}
    ]
  }
};

const modal = document.getElementById("modal");
const title = document.getElementById("panelTitle");
const lead = document.getElementById("lead");
const sections = document.getElementById("sections");
const eyebrow = document.getElementById("eyebrow");
const indexCode = document.getElementById("indexCode");
const indexLabel = document.getElementById("indexLabel");
const indexCopy = document.getElementById("indexCopy");
const railCode = document.getElementById("railCode");

let lastTrigger = null;

function openPanel(id, trigger){
  const d = content[id];
  if(!d) return;
  lastTrigger = trigger || null;

  indexCode.textContent = d.code;
  indexLabel.textContent = d.label;
  indexCopy.textContent = d.summary;
  eyebrow.textContent = d.eyebrow;
  title.textContent = d.title;
  lead.textContent = d.intro;
  document.getElementById("panel-proof-link").hidden = id !== "proofs";
  railCode.textContent = `${d.code} / ${d.label}`;

  sections.innerHTML = d.sections.map((s,i)=>`
    <section class="section-card">
      <div class="num">${String(i+1).padStart(2,"0")} / ${d.code}</div>
      <h2>${s.title}</h2>
      <p>${s.text}</p>
      <ul>${s.bullets.map(b=>`<li>${b}</li>`).join("")}</ul>
    </section>
  `).join("");

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  setTimeout(()=>document.querySelector(".close").focus(),80);
}

function closePanel(){
  document.body.style.overflow = "";
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden","true");
  if(lastTrigger) lastTrigger.focus();
}

document.querySelectorAll(".hotspot").forEach(btn=>{
  btn.addEventListener("click",()=>openPanel(btn.dataset.id,btn));
});
document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closePanel));
document.addEventListener("keydown",(e)=>{
  if(e.key==="Escape" && modal.classList.contains("is-open")) closePanel();
});

const yearEl = document.getElementById("year"); if (yearEl) yearEl.textContent = new Date().getFullYear();
