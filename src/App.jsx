import React, { useState, useMemo } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  // Purples
  p900:"#2D1558", p800:"#3A1A6E", p700:"#5B2D8E", p600:"#7B4DB8",
  p300:"#C4A8E8", p200:"#EDE6F6", p100:"#F7F3FC",
  // Greens
  g700:"#145A38", g600:"#1A7A4A", g200:"#D1F0DF", g100:"#F0FBF5",
  // Reds
  r700:"#991B1B", r600:"#C0392B", r200:"#FECACA", r100:"#FEF2F2",
  // Ambers
  a700:"#92400E", a600:"#B45309", a200:"#FDE68A", a100:"#FFFBEB",
  // Blues
  b700:"#1E3A8A", b600:"#1E5FAD", b200:"#BFDBFE", b100:"#EFF6FF",
  // Teals
  t600:"#0D7490", t200:"#A5F3FC", t100:"#F0FDFF",
  // Neutrals
  white:"#FFFFFF", gray50:"#F9F8FB", gray100:"#F1EEF7", gray200:"#E2DCF0",
  gray300:"#C4B8DC", gray400:"#8B7AAE", gray500:"#5D4E7A", gray600:"#3D2E5C",
  text:"#1A1028", text2:"#3D2E5C", text3:"#7A6A9A", border:"#DDD6EE",
  shadow:"0 1px 3px rgba(58,26,110,.09)",
  shadowMd:"0 4px 16px rgba(58,26,110,.13)",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const TASAS = { USD:{compra:59.25,venta:59.75}, EUR:{compra:64.10,venta:64.70} };

const CLIENTES_FX = [
  {id:"CLI-00142",nombre:"Juan Carlos Méndez Reyes",doc:"001-0234567-8",tipo:"fisica",estado:"aprobado",riesgo:"bajo",volumen:45200,ops:12},
  {id:"CLI-00089",nombre:"María Elena Rodríguez",doc:"AB-1234567",tipo:"fisica",estado:"aprobado",riesgo:"bajo",volumen:18400,ops:6},
  {id:"CLI-00231",nombre:"Roberto Pérez Familia",doc:"001-0987654-3",tipo:"fisica",estado:"aprobado",riesgo:"medio",volumen:124000,ops:31},
  {id:"CLI-00198",nombre:"Distribuidora Omega, SRL",doc:"1-30-12345-6",tipo:"juridica",estado:"aprobado",riesgo:"medio",volumen:380000,ops:48},
];

const CLIENTES_FIN = [
  {id:"CLF-001",nombre:"Carlos Empresas, SRL",rnc:"1-30-98765-4",tipo:"juridica",estado:"aprobado",riesgo:"bajo",sector:"Comercio",scoring:"A",ingresos:850000,deuda:120000,pep:false,kyc:"vigente"},
  {id:"CLF-002",nombre:"Ana Martínez",cedula:"001-0445566-7",tipo:"fisica",estado:"aprobado",riesgo:"bajo",sector:"Servicios",scoring:"B",ingresos:65000,deuda:18000,pep:false,kyc:"vigente"},
  {id:"CLF-003",nombre:"Importadora Delta, SA",rnc:"1-01-34567-8",tipo:"juridica",estado:"analisis",riesgo:"medio",sector:"Importación",scoring:"B",ingresos:2400000,deuda:380000,pep:false,kyc:"pendiente"},
  {id:"CLF-004",nombre:"Roberto Sánchez",cedula:"001-0778899-1",tipo:"fisica",estado:"aprobado",riesgo:"medio",sector:"Construcción",scoring:"C",ingresos:110000,deuda:45000,pep:true,kyc:"vigente"},
  {id:"CLF-005",nombre:"Grupo Meridian, SRL",rnc:"1-30-11223-5",tipo:"juridica",estado:"alto_riesgo",riesgo:"alto",sector:"Holding",scoring:"D",ingresos:5800000,deuda:1200000,pep:false,kyc:"vencido"},
];

const SOLICITUDES = [
  {id:"SOL-2026-0018",fecha:"01/04/2026",cliente:"CLF-001",nombre:"Carlos Empresas, SRL",producto:"Préstamo Empresarial",monto:500000,moneda:"DOP",plazo:24,tasa:18.5,estado:"en_analisis",scoring:"A",analista:"M. Analista"},
  {id:"SOL-2026-0017",fecha:"31/03/2026",cliente:"CLF-002",nombre:"Ana Martínez",producto:"Préstamo Consumo",monto:85000,moneda:"DOP",plazo:12,tasa:22.0,estado:"aprobado",scoring:"B",analista:"M. Analista"},
  {id:"SOL-2026-0016",fecha:"30/03/2026",cliente:"CLF-004",nombre:"Roberto Sánchez",producto:"Garantía Vehicular",monto:250000,moneda:"DOP",plazo:36,tasa:19.5,estado:"comite",scoring:"C",analista:"M. Analista"},
  {id:"SOL-2026-0015",fecha:"28/03/2026",cliente:"CLF-003",nombre:"Importadora Delta, SA",producto:"Línea de Crédito",monto:1500000,moneda:"DOP",plazo:12,tasa:16.0,estado:"pendiente_docs",scoring:"B",analista:"M. Analista"},
];

const PRESTAMOS = [
  {id:"PRE-2026-0012",cliente:"CLF-001",nombre:"Carlos Empresas, SRL",producto:"Empresarial",monto:500000,saldo:487500,cuota:24500,prox:"15/04/2026",mora:0,dias:0,estado:"vigente",tasa:18.5,plazo:24},
  {id:"PRE-2026-0009",cliente:"CLF-002",nombre:"Ana Martínez",producto:"Consumo",monto:85000,saldo:72400,cuota:7800,prox:"10/04/2026",mora:0,dias:0,estado:"vigente",tasa:22.0,plazo:12},
  {id:"PRE-2026-0007",cliente:"CLF-004",nombre:"Roberto Sánchez",producto:"Garantía Vehicular",monto:250000,saldo:228000,cuota:9200,prox:"05/04/2026",mora:4800,dias:12,estado:"mora",tasa:19.5,plazo:36},
  {id:"PRE-2025-0044",cliente:"CLF-005",nombre:"Grupo Meridian, SRL",producto:"Empresarial",monto:800000,saldo:680000,cuota:28000,prox:"01/03/2026",mora:84000,dias:45,estado:"vencido",tasa:17.0,plazo:48},
];

const FACTURAS = [
  {id:"FAC-001",cedente:"CLF-001",cedNombre:"Carlos Empresas, SRL",deudor:"Farmacias Nacional, SA",ncf:"B0100000123",fecha:"15/03/2026",vence:"15/04/2026",monto:320000,estado:"aprobado",financiado:288000,reserva:32000},
  {id:"FAC-002",cedente:"CLF-003",cedNombre:"Importadora Delta, SA",deudor:"Supermercados La Sirena",ncf:"E0100000456",fecha:"20/03/2026",vence:"20/04/2026",monto:180000,estado:"validacion",financiado:0,reserva:0},
  {id:"FAC-003",cedente:"CLF-001",cedNombre:"Carlos Empresas, SRL",deudor:"Grupo León Jimenes",ncf:"B0100000789",fecha:"25/03/2026",vence:"25/04/2026",monto:540000,estado:"pendiente",financiado:0,reserva:0},
];

const ALERTAS_PLAFT = [
  {id:"APL-001",fecha:"01/04/2026",tipo:"Operación inusual",cliente:"CLF-005",nombre:"Grupo Meridian, SRL",descripcion:"Múltiples pagos de terceros sin justificación",riesgo:"alto",estado:"nueva",asignado:"Oficial Cumplimiento"},
  {id:"APL-002",fecha:"30/03/2026",tipo:"PEP detectado",cliente:"CLF-004",nombre:"Roberto Sánchez",descripcion:"Cliente clasificado como PEP — requiere DDA",riesgo:"alto",estado:"analisis",asignado:"Oficial Cumplimiento"},
  {id:"APL-003",fecha:"28/03/2026",tipo:"KYC vencido",cliente:"CLF-005",nombre:"Grupo Meridian, SRL",descripcion:"Expediente KYC vencido hace 45 días",riesgo:"medio",estado:"info_solicitada",asignado:"Analista Cumplimiento"},
];

const GARANTIAS = [
  {id:"GAR-001",prestamo:"PRE-2026-0012",tipo:"Inmueble",desc:"Apartamento sector Naco, SDQ",valor:850000,tasacion:"01/03/2026",cobertura:"170%",estado:"activa",vence:"N/A"},
  {id:"GAR-002",prestamo:"PRE-2026-0007",tipo:"Vehículo",desc:"Toyota Hilux 2022, placa A-123456",valor:380000,tasacion:"15/02/2026",cobertura:"152%",estado:"activa",vence:"N/A"},
  {id:"GAR-003",prestamo:"PRE-2025-0044",tipo:"Pagaré",desc:"Pagaré #2025-044",valor:900000,tasacion:"N/A",cobertura:"132%",estado:"activa",vence:"01/12/2026"},
];

const COBROS = [
  {id:"COB-001",fecha:"28/03/2026",prestamo:"PRE-2026-0012",cliente:"Carlos Empresas",monto:24500,tipo:"Cuota",estado:"aplicado"},
  {id:"COB-002",fecha:"25/03/2026",prestamo:"PRE-2026-0009",cliente:"Ana Martínez",monto:7800,tipo:"Cuota",estado:"aplicado"},
  {id:"COB-003",fecha:"20/03/2026",prestamo:"PRE-2026-0007",cliente:"Roberto Sánchez",monto:5000,tipo:"Pago parcial",estado:"aplicado"},
];

const OPS_FX = [
  {id:"TXN-2026-0048",fecha:"01/04/2026",tipo:"compra",moneda:"USD",nombre:"Juan Carlos Méndez",forma:"efectivo",tasa:59.25,recibido:2000,monedaR:"USD",entregado:118500,monedaE:"DOP",usd:2000,estado:"completada",alerta:false},
  {id:"TXN-2026-0047",fecha:"31/03/2026",tipo:"compra",moneda:"USD",nombre:"Distribuidora Omega",forma:"transferencia",tasa:59.25,recibido:25000,monedaR:"USD",entregado:1481250,monedaE:"DOP",usd:25000,estado:"completada",alerta:true},
  {id:"TXN-2026-0046",fecha:"31/03/2026",tipo:"venta",moneda:"EUR",nombre:"María Elena Rodríguez",forma:"efectivo",tasa:64.70,recibido:64700,monedaR:"DOP",entregado:1000,monedaE:"EUR",usd:1082,estado:"completada",alerta:false},
];

const CAJA = {DOP:4820000,USD:85400,EUR:22600};

// ─── UTILITIES ────────────────────────────────────────────────────────────────
const fmt = (n,d=2)=>Number(n||0).toLocaleString("es-DO",{minimumFractionDigits:d,maximumFractionDigits:d});
const fmtM = (n,cur)=>`${cur} ${fmt(n)}`;
const pct = (v,t)=>t>0?Math.round(v/t*100):0;
const now = ()=>{const d=new Date();return `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;};
let txnSeq=49,solSeq=19,preSeq=13;

// ─── SHARED UI ────────────────────────────────────────────────────────────────
const Badge = ({color="gray",children,dot})=>{
  const map={green:{bg:C.g100,fg:C.g700,br:C.g200},red:{bg:C.r100,fg:C.r700,br:C.r200},amber:{bg:C.a100,fg:C.a700,br:C.a200},blue:{bg:C.b100,fg:C.b700,br:C.b200},purple:{bg:C.p200,fg:C.p700,br:C.p300},teal:{bg:C.t100,fg:C.t600,br:C.t200},gray:{bg:C.gray100,fg:C.gray500,br:C.gray200}};
  const s=map[color]||map.gray;
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,fontSize:10,fontWeight:600,padding:"2px 8px",borderRadius:4,background:s.bg,color:s.fg,border:`1px solid ${s.br}`,whiteSpace:"nowrap"}}>
    {dot&&<span style={{width:6,height:6,borderRadius:"50%",background:s.fg,flexShrink:0}}/>}{children}
  </span>;
};

const Btn=({children,onClick,v="primary",sz="md",disabled,full,style={}})=>{
  const vs={primary:{bg:C.p700,fg:"#fff",br:C.p800},secondary:{bg:C.white,fg:C.p700,br:C.gray200},danger:{bg:C.r600,fg:"#fff",br:C.r700},ghost:{bg:"transparent",fg:C.p700,br:"transparent"},gold:{bg:"#C9952A",fg:"#fff",br:"#A77A20"},success:{bg:C.g600,fg:"#fff",br:C.g700}};
  const ss={sm:{fs:10,p:"4px 10px"},md:{fs:12,p:"7px 14px"},lg:{fs:13,p:"10px 20px"}};
  const s=vs[v]||vs.primary; const z=ss[sz]||ss.md;
  return <button onClick={onClick} disabled={disabled} style={{background:s.bg,color:s.fg,border:`1px solid ${s.br}`,borderRadius:7,fontSize:z.fs,padding:z.p,fontWeight:600,cursor:disabled?"not-allowed":"pointer",opacity:disabled?.5:1,display:"inline-flex",alignItems:"center",gap:6,width:full?"100%":"auto",justifyContent:"center",fontFamily:"inherit",...style}}>{children}</button>;
};

const Input=({value,onChange,placeholder,type="text",readOnly,min,style={}})=>
  <input value={value} onChange={onChange} placeholder={placeholder} type={type} readOnly={readOnly} min={min}
    style={{width:"100%",padding:"8px 10px",fontSize:12,border:`1px solid ${readOnly?C.border:C.gray200}`,borderRadius:7,background:readOnly?C.gray50:C.white,color:readOnly?C.text3:C.text,fontFamily:"inherit",outline:"none",boxSizing:"border-box",...style}}/>;

const Sel=({value,onChange,children,style={}})=>
  <select value={value} onChange={onChange} style={{width:"100%",padding:"8px 10px",fontSize:12,border:`1px solid ${C.gray200}`,borderRadius:7,background:C.white,color:C.text,fontFamily:"inherit",outline:"none",cursor:"pointer",...style}}>{children}</select>;

const Field=({label,req,children,span})=>
  <div style={{display:"flex",flexDirection:"column",gap:4,marginBottom:10,gridColumn:span?`span ${span}`:undefined}}>
    <label style={{fontSize:10,fontWeight:600,color:C.text3,letterSpacing:".04em",textTransform:"uppercase"}}>{label}{req&&<span style={{color:C.r600}}> *</span>}</label>
    {children}
  </div>;

const Card=({children,style={}})=>
  <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:16,marginBottom:14,boxShadow:C.shadow,...style}}>{children}</div>;

const CardTitle=({children,action})=>
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
    <span style={{fontSize:10,fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",color:C.text3}}>{children}</span>
    {action&&<div style={{display:"flex",gap:6}}>{action}</div>}
  </div>;

const Stat=({label,value,sub,color,icon})=>
  <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:10,padding:"12px 14px",boxShadow:C.shadow}}>
    {icon&&<div style={{fontSize:18,marginBottom:4}}>{icon}</div>}
    <div style={{fontSize:10,color:C.text3,marginBottom:5,fontWeight:500}}>{label}</div>
    <div style={{fontSize:19,fontWeight:700,fontFamily:"monospace",color:color||C.text}}>{value}</div>
    {sub&&<div style={{fontSize:10,color:C.text3,marginTop:3}}>{sub}</div>}
  </div>;

const Alert=({type="info",children})=>{
  const map={info:{bg:C.b100,fg:C.b700,br:C.b200},warn:{bg:C.a100,fg:C.a700,br:C.a200},danger:{bg:C.r100,fg:C.r700,br:C.r200},success:{bg:C.g100,fg:C.g700,br:C.g200}};
  const s=map[type];
  return <div style={{background:s.bg,border:`1px solid ${s.br}`,borderRadius:8,padding:"10px 13px",fontSize:11,color:s.fg,marginBottom:10,lineHeight:1.6}}>{children}</div>;
};

const Modal=({title,onClose,children,width=560})=>
  <div style={{position:"fixed",inset:0,background:"rgba(26,16,40,.6)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,padding:16}}>
    <div style={{background:C.white,borderRadius:14,width:"100%",maxWidth:width,maxHeight:"90vh",overflow:"auto",boxShadow:"0 20px 60px rgba(58,26,110,.25)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px",borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,background:C.white,zIndex:1}}>
        <span style={{fontSize:15,fontWeight:700,color:C.text}}>{title}</span>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:C.text3,lineHeight:1}}>×</button>
      </div>
      <div style={{padding:20}}>{children}</div>
    </div>
  </div>;

const Tbl=({cols,rows,onRow,compact})=>
  <div style={{overflowX:"auto"}}>
    <table style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr>{cols.map((c,i)=><th key={i} style={{fontSize:10,color:C.text3,textAlign:"left",padding:compact?"5px 7px":"7px 8px",borderBottom:`1px solid ${C.border}`,fontWeight:500,letterSpacing:".05em",textTransform:"uppercase",whiteSpace:"nowrap"}}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i} onClick={()=>onRow&&onRow(i)} style={{cursor:onRow?"pointer":"default"}} onMouseEnter={e=>{if(onRow)e.currentTarget.style.background=C.gray50}} onMouseLeave={e=>e.currentTarget.style.background=""}>
        {r.map((c,j)=><td key={j} style={{fontSize:11,padding:compact?"5px 7px":"8px 8px",borderBottom:`1px solid ${C.border}`,maxWidth:200,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;

const Progress=({value,max,color=C.p700})=>{
  const p=Math.min(100,Math.round((value/max)*100));
  return <div style={{height:6,background:C.gray100,borderRadius:3,overflow:"hidden"}}>
    <div style={{width:`${p}%`,height:"100%",background:color,borderRadius:3,transition:"width .3s"}}/>
  </div>;
};

const Divider=()=><div style={{height:1,background:C.border,margin:"12px 0"}}/>;

// ─── NAV DATA ─────────────────────────────────────────────────────────────────
const NAV=[
  {section:"CURRENCY EXCHANGE",items:[
    {id:"fx_dashboard",label:"Dashboard FX",icon:"⊞"},
    {id:"fx_operacion",label:"Nueva operación",icon:"⇄"},
    {id:"fx_clientes",label:"Clientes FX",icon:"👤"},
    {id:"fx_tasas",label:"Tasas",icon:"📈"},
    {id:"fx_caja",label:"Caja & Tesorería",icon:"🏦"},
    {id:"fx_cumplimiento",label:"Cumplimiento FX",icon:"🛡"},
    {id:"fx_contabilidad",label:"Contabilidad FX",icon:"📒"},
    {id:"fx_reportes",label:"Reportes FX",icon:"📊"},
    {id:"fx_bitacora",label:"Bitácora",icon:"🔍"},
  ]},
  {section:"FINANCIAL PLATFORM",items:[
    {id:"fin_dashboard",label:"Dashboard Financiero",icon:"⊞"},
    {id:"fin_clientes",label:"Clientes / KYC",icon:"👥"},
    {id:"fin_plaft",label:"Cumplimiento / PLAFT",icon:"🛡"},
    {id:"fin_solicitudes",label:"Solicitudes",icon:"📋"},
    {id:"fin_analisis",label:"Análisis de Crédito",icon:"🔬"},
    {id:"fin_comite",label:"Comité & Aprobaciones",icon:"✅"},
    {id:"fin_prestamos",label:"Préstamos",icon:"💰"},
    {id:"fin_factoring",label:"Factoring",icon:"📄"},
    {id:"fin_lineas",label:"Líneas de Crédito",icon:"📑"},
    {id:"fin_contratos",label:"Contratos",icon:"📝"},
    {id:"fin_desembolsos",label:"Desembolsos",icon:"💸"},
    {id:"fin_cartera",label:"Cartera",icon:"🗂"},
    {id:"fin_cobranza",label:"Cobranza",icon:"🔔"},
    {id:"fin_garantias",label:"Garantías",icon:"🔐"},
    {id:"fin_contabilidad",label:"Contabilidad",icon:"📒"},
    {id:"fin_tesoreria",label:"Tesorería",icon:"🏛"},
    {id:"fin_reportes",label:"Reportes Gerenciales",icon:"📊"},
    {id:"fin_auditoria",label:"Auditoría",icon:"🔍"},
  ]},
];

// ═══════════════════════════════════════════════════════════════════════════════
// FX MODULES
// ═══════════════════════════════════════════════════════════════════════════════

const FxDashboard=({ops,alertasFx})=>{
  const compras=ops.filter(o=>o.tipo==="compra");
  const ventas=ops.filter(o=>o.tipo==="venta");
  const volUSD=ops.reduce((a,o)=>a+o.usd,0);
  return <div>
    <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:4}}>Dashboard Currency Exchange</h2>
    <p style={{fontSize:11,color:C.text3,marginBottom:16}}>ANTAA RNC 1-33-06856-7 · {now()}</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <Stat label="Vol. compras USD" value={`$${fmt(compras.reduce((a,o)=>a+o.usd,0))}`} color={C.g600} icon="↓"/>
      <Stat label="Vol. ventas USD" value={`$${fmt(ventas.reduce((a,o)=>a+o.usd,0))}`} color={C.b600} icon="↑"/>
      <Stat label="Operaciones hoy" value={ops.length} color={C.p700}/>
      <Stat label="Alertas abiertas" value={alertasFx} color={alertasFx>0?C.r600:C.g600}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:14}}>
      {[["DOP",C.gray600],[`USD · T.C: ${TASAS.USD.compra}/${TASAS.USD.venta}`,C.g600],[`EUR · T.C: ${TASAS.EUR.compra}/${TASAS.EUR.venta}`,C.b600]].map(([lbl,col],i)=>{
        const cur=["DOP","USD","EUR"][i];
        return <Card key={cur} style={{marginBottom:0}}>
          <div style={{fontSize:11,color:C.text3,marginBottom:4,fontWeight:500}}>{lbl}</div>
          <div style={{fontSize:22,fontWeight:700,fontFamily:"monospace",color:col}}>{cur} {fmt(CAJA[cur])}</div>
          <div style={{fontSize:10,color:C.text3,marginTop:4}}>Saldo disponible en caja</div>
        </Card>;
      })}
    </div>
    <Card>
      <CardTitle>Últimas operaciones FX</CardTitle>
      <Tbl cols={["Folio","Tipo","Cliente","Par","Recibido","Entregado","Tasa","Forma","Alerta"]}
        rows={ops.map(o=>[
          <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{o.id}</span>,
          <Badge color={o.tipo==="compra"?"green":"blue"}>{o.tipo.toUpperCase()}</Badge>,
          o.nombre.split(" ").slice(0,2).join(" "),
          `${o.monedaR}/${o.monedaE}`,
          <span style={{fontFamily:"monospace",fontSize:11}}>{fmtM(o.recibido,o.monedaR)}</span>,
          <span style={{fontFamily:"monospace",fontSize:11}}>{fmtM(o.entregado,o.monedaE)}</span>,
          o.tasa,
          <Badge color={o.forma==="efectivo"?"amber":"blue"}>{o.forma}</Badge>,
          <Badge color={o.alerta?"amber":"green"}>{o.alerta?"⚠ Alerta":"OK"}</Badge>,
        ])}/>
    </Card>
  </div>;
};

const FxOperacion=({clientes,ops,setOps})=>{
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({clienteId:"",tipo:"compra",moneda:"USD",forma:"efectivo",monto:"",tasa:"",banco:"",ref:""});
  const [cli,setCli]=useState(null);
  const [calc,setCalc]=useState(null);
  const [err,setErr]=useState("");
  const [alerta,setAlerta]=useState(null);
  const [pf,setPf]=useState({proc:"",prop:"",act:"",medio:"",dec:false});
  const [done,setDone]=useState(false);

  const buscar=()=>{
    const c=clientes.find(x=>x.id===form.clienteId||x.doc===form.clienteId);
    if(!c){setErr("Cliente no encontrado.");return;}
    if(c.estado!=="aprobado"){setErr(`Cliente ${c.estado}. Solo clientes aprobados pueden operar.`);return;}
    setCli(c);setErr("");
    setForm(f=>({...f,tasa:String(TASAS[f.moneda]?.[f.tipo==="compra"?"compra":"venta"]||"")}));
  };

  const calcular=()=>{
    const m=parseFloat(form.monto),t=parseFloat(form.tasa);
    if(!m||m<=0){setErr("Monto inválido.");return;}
    if(!t){setErr("Tasa inválida.");return;}
    let rec,monR,ent,monE,usd;
    if(form.tipo==="compra"){rec=m;monR=form.moneda;ent=+(m*t).toFixed(2);monE="DOP";usd=form.moneda==="USD"?m:+(m*1.082).toFixed(2);}
    else{rec=m;monR="DOP";ent=+(m/t).toFixed(4);monE=form.moneda;usd=+(ent*(form.moneda==="EUR"?1.082:1)).toFixed(2);}
    setCalc({rec,monR,ent,monE,t,usd});setErr("");
    if(usd>=10000){setAlerta({nivel:usd>=15000&&form.forma==="efectivo"?"RTE":"DDR",usd});}
    setStep(3);
  };

  const confirmar=()=>{
    if(alerta&&(!pf.proc||!pf.prop||!pf.act||!pf.medio||!pf.dec)){setErr("Complete el formulario de procedencia de fondos.");return;}
    const folio=`TXN-2026-${String(txnSeq++).padStart(4,"0")}`;
    setOps(p=>[{id:folio,fecha:now().split(" ")[0],tipo:form.tipo,moneda:form.moneda,nombre:cli.nombre,forma:form.forma,tasa:calc.t,recibido:calc.rec,monedaR:calc.monR,entregado:calc.ent,monedaE:calc.monE,usd:calc.usd,estado:"completada",alerta:!!alerta},...p]);
    setDone(true);setStep(5);
  };

  const reset=()=>{setStep(1);setForm({clienteId:"",tipo:"compra",moneda:"USD",forma:"efectivo",monto:"",tasa:"",banco:"",ref:""});setCli(null);setCalc(null);setErr("");setAlerta(null);setDone(false);};

  return <div>
    <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:4}}>Nueva operación de cambio</h2>
    <p style={{fontSize:11,color:C.text3,marginBottom:16}}>Solo clientes KYC aprobados · ANTAA RNC 1-33-06856-7</p>

    <div style={{display:"flex",gap:16,marginBottom:20,padding:"12px 16px",background:C.p100,borderRadius:10,border:`1px solid ${C.gray200}`}}>
      {[["1","Cliente"],["2","Operación"],["3","Validación"],["4","Confirmar"],["5","Recibo"]].map(([n,l])=><div key={n} style={{display:"flex",alignItems:"center",gap:6,fontSize:11,fontWeight:parseInt(n)===step?700:400,color:parseInt(n)===step?C.p700:parseInt(n)<step?C.g600:C.text3}}>
        <span style={{width:20,height:20,borderRadius:"50%",background:parseInt(n)===step?C.p700:parseInt(n)<step?C.g600:C.gray200,color:parseInt(n)<=step?"#fff":C.text3,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700}}>{parseInt(n)<step?"✓":n}</span>{l}
      </div>)}
    </div>

    {step===1&&<Card>
      <CardTitle>Paso 1 · Identificar cliente</CardTitle>
      <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:8,marginBottom:10}}>
        <Input value={form.clienteId} onChange={e=>setForm(f=>({...f,clienteId:e.target.value}))} placeholder="CLI-XXXXX o número de documento" />
        <Btn onClick={buscar}>Buscar</Btn>
      </div>
      {err&&<Alert type="danger">{err}</Alert>}
      {cli&&<div style={{background:C.g100,border:`1px solid ${C.g200}`,borderRadius:8,padding:12}}>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <div><div style={{fontWeight:700,fontSize:13,color:C.text}}>{cli.nombre}</div><div style={{fontSize:11,color:C.text3,marginTop:2}}>{cli.id} · {cli.doc}</div></div>
          <div style={{display:"flex",gap:4,flexDirection:"column",alignItems:"flex-end"}}><Badge color="green">✓ Aprobado</Badge><Badge color={cli.riesgo==="bajo"?"green":cli.riesgo==="medio"?"amber":"red"}>Riesgo {cli.riesgo}</Badge></div>
        </div>
        <div style={{marginTop:10}}><Btn onClick={()=>setStep(2)}>Continuar →</Btn></div>
      </div>}
      <div style={{marginTop:10,fontSize:10,color:C.text3}}>Prueba: CLI-00142 · CLI-00089 · CLI-00198</div>
    </Card>}

    {step===2&&<Card>
      <CardTitle>Paso 2 · Datos de la operación</CardTitle>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label="Tipo" req><Sel value={form.tipo} onChange={e=>setForm(f=>({...f,tipo:e.target.value,tasa:String(TASAS[f.moneda]?.[e.target.value==="compra"?"compra":"venta"]||"")}))}>
          <option value="compra">Compra (recibe divisa, entrega DOP)</option><option value="venta">Venta (recibe DOP, entrega divisa)</option>
        </Sel></Field>
        <Field label="Moneda" req><Sel value={form.moneda} onChange={e=>setForm(f=>({...f,moneda:e.target.value,tasa:String(TASAS[e.target.value]?.[f.tipo==="compra"?"compra":"venta"]||"")}))}>
          <option value="USD">USD</option><option value="EUR">EUR</option>
        </Sel></Field>
        <Field label="Forma" req><Sel value={form.forma} onChange={e=>setForm(f=>({...f,forma:e.target.value}))}>
          <option value="efectivo">Efectivo</option><option value="transferencia">Transferencia</option>
        </Sel></Field>
        <Field label="Tasa" req><Input value={form.tasa} onChange={e=>setForm(f=>({...f,tasa:e.target.value}))} type="number"/></Field>
        <Field label={form.tipo==="compra"?`Monto recibido (${form.moneda})`:"Monto recibido (DOP)"} req><Input value={form.monto} onChange={e=>setForm(f=>({...f,monto:e.target.value}))} type="number"/></Field>
        {form.forma==="transferencia"&&<Field label="Banco"><Input value={form.banco} onChange={e=>setForm(f=>({...f,banco:e.target.value}))} placeholder="Nombre del banco"/></Field>}
      </div>
      {err&&<Alert type="danger">{err}</Alert>}
      <div style={{display:"flex",gap:8}}><Btn v="secondary" onClick={()=>setStep(1)}>← Atrás</Btn><Btn onClick={calcular}>Calcular →</Btn></div>
    </Card>}

    {step===3&&calc&&<div>
      {alerta&&<div style={{background:alerta.nivel==="RTE"?C.r100:C.a100,border:`2px solid ${alerta.nivel==="RTE"?C.r600:C.a600}`,borderRadius:10,padding:16,marginBottom:14}}>
        <div style={{fontSize:13,fontWeight:700,color:alerta.nivel==="RTE"?C.r700:C.a700,marginBottom:8}}>
          {alerta.nivel==="RTE"?"⛔ POSIBLE RTE — Transacción en efectivo ≥ US$15,000":"⚠️ ALERTA DDR — Monto equivalente ≥ US$10,000"}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <Field label="Procedencia de fondos *"><Input value={pf.proc} onChange={e=>setPf(p=>({...p,proc:e.target.value}))} placeholder="Fuente de los fondos"/></Field>
          <Field label="Propósito de la transacción *"><Input value={pf.prop} onChange={e=>setPf(p=>({...p,prop:e.target.value}))} placeholder="Propósito declarado"/></Field>
          <Field label="Actividad generadora *"><Input value={pf.act} onChange={e=>setPf(p=>({...p,act:e.target.value}))} placeholder="Actividad económica"/></Field>
          <Field label="Medio por el que recibió fondos *"><Input value={pf.medio} onChange={e=>setPf(p=>({...p,medio:e.target.value}))} placeholder="Efectivo / cheque / transferencia"/></Field>
        </div>
        <label style={{display:"flex",alignItems:"center",gap:8,fontSize:11,marginTop:8,cursor:"pointer"}}>
          <input type="checkbox" checked={pf.dec} onChange={e=>setPf(p=>({...p,dec:e.target.checked}))}/>
          El cliente declara que los fondos provienen de actividades lícitas y la información es correcta.
        </label>
      </div>}
      <Card>
        <CardTitle>Paso 3 · Resumen</CardTitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:0}}>
          {[["Cliente",cli.nombre],["Documento",cli.doc],["Tipo",`${form.tipo.toUpperCase()} ${form.moneda}`],["Forma",form.forma],["Tasa",calc.t],["Equiv. USD",`USD ${fmt(calc.usd)}`]].map(([k,v])=><div key={k} style={{padding:"6px 0",borderBottom:`1px solid ${C.border}`,fontSize:11,display:"flex",justifyContent:"space-between"}}>
            <span style={{color:C.text3}}>{k}</span><span style={{fontWeight:500,fontFamily:"monospace"}}>{v}</span>
          </div>)}
        </div>
        <div style={{background:C.p100,border:`1px solid ${C.gray200}`,borderRadius:8,padding:"12px 14px",marginTop:12}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4}}><span style={{color:C.text3}}>Recibe</span><span style={{fontWeight:700,fontFamily:"monospace",color:C.g600}}>{fmtM(calc.rec,calc.monR)}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:15,fontWeight:700}}><span style={{color:C.text3}}>Entrega</span><span style={{fontFamily:"monospace",color:C.p700}}>{fmtM(calc.ent,calc.monE)}</span></div>
        </div>
        {err&&<Alert type="danger" style={{marginTop:8}}>{err}</Alert>}
        <div style={{display:"flex",gap:8,marginTop:12}}><Btn v="secondary" onClick={()=>setStep(2)}>← Atrás</Btn><Btn onClick={()=>{if(alerta&&(!pf.proc||!pf.prop||!pf.act||!pf.medio||!pf.dec)){setErr("Complete el formulario de procedencia.");return;}setStep(4);setErr("");}}>Revisar →</Btn></div>
      </Card>
    </div>}

    {step===4&&calc&&<Card>
      <CardTitle>Paso 4 · Confirmar operación</CardTitle>
      <Alert type="info">Una vez confirmada, la operación no puede eliminarse. Las correcciones requieren autorización.</Alert>
      <div style={{background:C.gray50,borderRadius:8,padding:14,marginBottom:14,border:`1px solid ${C.border}`,fontSize:11,lineHeight:2}}>
        Cliente: <strong>{cli.nombre}</strong> · Doc: {cli.doc}<br/>
        Tipo: <strong>{form.tipo.toUpperCase()} {form.moneda}</strong> · Forma: {form.forma} · Tasa: {calc.t}<br/>
        ANTAA recibe: <strong style={{color:C.g600}}>{fmtM(calc.rec,calc.monR)}</strong> — ANTAA entrega: <strong style={{color:C.p700}}>{fmtM(calc.ent,calc.monE)}</strong>
      </div>
      <div style={{fontSize:10,color:C.a700,background:C.a100,padding:"8px 12px",borderRadius:6,marginBottom:14,lineHeight:1.6}}>
        "El cliente declara que la información suministrada es correcta y que los fondos involucrados provienen de actividades lícitas. Esta operación podrá estar sujeta a validaciones adicionales conforme a las políticas de cumplimiento de ANTAA y la normativa aplicable."
      </div>
      <div style={{display:"flex",gap:8}}><Btn v="secondary" onClick={()=>setStep(3)}>← Atrás</Btn><Btn v="gold" onClick={confirmar}>✓ Confirmar y generar recibo</Btn></div>
    </Card>}

    {step===5&&done&&<div>
      <Alert type="success">✓ Operación completada exitosamente.</Alert>
      <Card style={{border:`2px solid ${C.p700}`,fontFamily:"Georgia, serif"}}>
        <div style={{textAlign:"center",borderBottom:`2px solid ${C.p700}`,paddingBottom:12,marginBottom:14}}>
          <div style={{fontSize:20,fontWeight:700,color:C.p700,letterSpacing:2}}>ANTAA</div>
          <div style={{fontSize:10,color:C.text3}}>RNC 1-33-06856-7</div>
          <div style={{fontSize:12,fontWeight:600,marginTop:8,color:C.p700,letterSpacing:1}}>COMPROBANTE DE CAMBIO DE DIVISAS</div>
        </div>
        <div style={{fontSize:11,lineHeight:2}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span>Cliente:</span><strong>{cli.nombre}</strong></div>
          <div style={{display:"flex",justifyContent:"space-between"}}><span>Tipo:</span><strong>{form.tipo.toUpperCase()} {form.moneda}</strong></div>
          <div style={{display:"flex",justifyContent:"space-between"}}><span>Tasa:</span><strong style={{fontFamily:"monospace"}}>{calc.t}</strong></div>
          <div style={{display:"flex",justifyContent:"space-between"}}><span>Recibido:</span><strong style={{fontFamily:"monospace",color:C.g600}}>{fmtM(calc.rec,calc.monR)}</strong></div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:14,fontWeight:700}}><span>Entregado:</span><span style={{fontFamily:"monospace",color:C.p700}}>{fmtM(calc.ent,calc.monE)}</span></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginTop:24}}>
          {["Firma del cliente","Firma del cajero ANTAA"].map(t=><div key={t} style={{textAlign:"center"}}><div style={{height:1,background:C.gray300,marginTop:32,marginBottom:4}}/><div style={{fontSize:9,color:C.text3}}>{t}</div></div>)}
        </div>
      </Card>
      <div style={{display:"flex",gap:8}}><Btn v="secondary" onClick={()=>window.print()}>🖨 Imprimir</Btn><Btn onClick={reset}>+ Nueva operación</Btn></div>
    </div>}
  </div>;
};

const FxClientes=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Clientes FX / KYC</h2>
  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
    {[["Total",CLIENTES_FX.length,null],["Aprobados",CLIENTES_FX.filter(c=>c.estado==="aprobado").length,C.g600],["Pendientes",0,C.a600],["Alto riesgo",0,C.r600]].map(([l,v,col])=><Stat key={l} label={l} value={v} color={col}/>)}
  </div>
  <Card>
    <Tbl cols={["ID","Nombre","Tipo","Documento","Riesgo","Estado","Volumen","Ops"]}
      rows={CLIENTES_FX.map(c=>[
        <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{c.id}</span>,
        c.nombre,
        <Badge color={c.tipo==="fisica"?"blue":"purple"}>{c.tipo==="fisica"?"Física":"Jurídica"}</Badge>,
        <span style={{fontFamily:"monospace",fontSize:10}}>{c.doc}</span>,
        <Badge color={c.riesgo==="bajo"?"green":c.riesgo==="medio"?"amber":"red"}>{c.riesgo}</Badge>,
        <Badge color="green">{c.estado}</Badge>,
        <span style={{fontFamily:"monospace",fontSize:11}}>USD {fmt(c.volumen)}</span>,
        c.ops
      ])}/>
  </Card>
</div>;

const FxTasas=()=>{
  const [show,setShow]=useState(false);
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
      <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Tasas de cambio</h2><p style={{fontSize:11,color:C.text3}}>Solo el Administrador puede registrar · No se permite edición retroactiva</p></div>
      <Btn onClick={()=>setShow(true)}>+ Registrar tasas</Btn>
    </div>
    <Alert type="info">Las tasas utilizadas en operaciones son inmutables. Toda corrección crea una nueva versión conservando el historial.</Alert>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
      {["USD","EUR"].map(cur=><Card key={cur} style={{border:`1px solid ${C.p300}`,marginBottom:0}}>
        <CardTitle>{cur}/DOP — Vigente hoy <Badge color="green">Activa</Badge></CardTitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {[["COMPRA",TASAS[cur].compra,C.g600,C.g100],[" VENTA",TASAS[cur].venta,C.r600,C.r100]].map(([lbl,val,col,bg])=><div key={lbl} style={{textAlign:"center",background:bg,borderRadius:8,padding:14}}>
            <div style={{fontSize:9,color:col,fontWeight:700,letterSpacing:".08em"}}>{lbl}</div>
            <div style={{fontSize:28,fontWeight:700,fontFamily:"monospace",color:col}}>{val}</div>
            <div style={{fontSize:10,color:C.text3}}>RD$ por 1 {cur}</div>
          </div>)}
        </div>
        <div style={{marginTop:8,fontSize:10,color:C.text3}}>Spread: {(TASAS[cur].venta-TASAS[cur].compra).toFixed(2)} DOP · Admin · 01/04/2026</div>
      </Card>)}
    </div>
    <Card><CardTitle>Historial</CardTitle>
      <Tbl cols={["Fecha","Par","Compra","Venta","Spread","Registrado por"]} rows={[
        ["01/04/2026",<Badge color="green">USD/DOP</Badge>,<span style={{color:C.g600,fontFamily:"monospace",fontWeight:600}}>59.25</span>,<span style={{color:C.r600,fontFamily:"monospace",fontWeight:600}}>59.75</span>,"0.50","Admin"],
        ["01/04/2026",<Badge color="blue">EUR/DOP</Badge>,<span style={{color:C.g600,fontFamily:"monospace",fontWeight:600}}>64.10</span>,<span style={{color:C.r600,fontFamily:"monospace",fontWeight:600}}>64.70</span>,"0.60","Admin"],
        ["31/03/2026",<Badge color="green">USD/DOP</Badge>,<span style={{color:C.g600,fontFamily:"monospace",fontWeight:600}}>59.10</span>,<span style={{color:C.r600,fontFamily:"monospace",fontWeight:600}}>59.60</span>,"0.50","Admin"],
      ]}/>
    </Card>
    {show&&<Modal title="Registrar tasas del día" onClose={()=>setShow(false)}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label="Fecha de vigencia" req><Input type="date"/></Field>
        <Field label="Moneda" req><Sel><option>USD</option><option>EUR</option></Sel></Field>
        <Field label="Tasa de compra" req><Input type="number" placeholder="0.0000"/></Field>
        <Field label="Tasa de venta" req><Input type="number" placeholder="0.0000"/></Field>
        <Field label="Hora de inicio"><Input type="time"/></Field>
        <Field label="Observaciones"><Input placeholder="Notas opcionales"/></Field>
      </div>
      <div style={{display:"flex",gap:8,marginTop:8}}><Btn v="secondary" onClick={()=>setShow(false)}>Cancelar</Btn><Btn onClick={()=>setShow(false)}>Guardar</Btn></div>
    </Modal>}
  </div>;
};

const FxCaja=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Caja & Tesorería FX</h2>
  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:14}}>
    {[["DOP",C.gray600],["USD",C.g600],["EUR",C.b600]].map(([cur,col])=><Card key={cur} style={{marginBottom:0,border:`2px solid ${col}20`}}>
      <div style={{fontSize:11,color:C.text3,fontWeight:500,marginBottom:4}}>Caja {cur}</div>
      <div style={{fontSize:22,fontWeight:700,fontFamily:"monospace",color:col}}>{cur} {fmt(CAJA[cur])}</div>
      {cur!=="DOP"&&<div style={{fontSize:10,color:C.text3}}>≈ DOP {fmt(CAJA[cur]*TASAS[cur].compra)}</div>}
      <div style={{display:"flex",gap:6,marginTop:10}}><Btn sz="sm" v="secondary">↓ Ingreso</Btn><Btn sz="sm" v="secondary">↑ Egreso</Btn></div>
    </Card>)}
  </div>
  <div style={{display:"flex",gap:8,marginBottom:14}}>
    {["🔓 Apertura","📋 Arqueo","🔒 Cierre","📊 Conciliación"].map(a=><Btn key={a} v="secondary">{a}</Btn>)}
  </div>
  <Card><CardTitle>Movimientos del día</CardTitle>
    <Tbl cols={["Hora","Tipo","Concepto","Moneda","Monto","Saldo"]} rows={[
      ["09:42",<Badge color="red">Egreso</Badge>,"Entrega TXN-2026-0048",<Badge color="gray">DOP</Badge>,<span style={{color:C.r600,fontFamily:"monospace"}}>-118,500</span>,"4,820,000"],
      ["09:42",<Badge color="green">Ingreso</Badge>,"Recepción TXN-2026-0048",<Badge color="green">USD</Badge>,<span style={{color:C.g600,fontFamily:"monospace"}}>+2,000</span>,"85,400"],
      ["08:00",<Badge color="gray">Apertura</Badge>,"Apertura de caja",<Badge color="gray">DOP</Badge>,"—","4,938,500"],
    ]}/>
  </Card>
</div>;

const FxCumplimiento=({alertasFx,setAlertasFx})=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Cumplimiento FX</h2>
  <Alert type="warn">Las alertas no pueden eliminarse. Solo el Oficial de Cumplimiento puede cerrarlas con decisión documentada.</Alert>
  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:14}}>
    <Stat label="Alertas abiertas" value={alertasFx} color={C.r600}/>
    <Stat label="Operaciones ≥US$10K" value={1} color={C.a600}/>
    <Stat label="Posibles RTE" value={0} color={C.b600}/>
  </div>
  <Card><CardTitle>Alertas FX activas</CardTitle>
    <Tbl cols={["ID","Fecha","Tipo","Cliente","Monto USD","Prioridad","Estado"]} rows={[
      ["APL-FX-001","01/04/2026","Umbral US$10,000","Distribuidora Omega",<span style={{fontFamily:"monospace",fontWeight:600}}>USD 25,000</span>,<Badge color="red">Alta</Badge>,<Badge color="amber">Pendiente</Badge>],
    ]}/>
  </Card>
</div>;

const FxContabilidad=({ops})=><div>
  <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
    <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Contabilidad FX</h2><p style={{fontSize:11,color:C.text3}}>Asientos automáticos · Doble partida · Plan DGII</p></div>
    <div style={{display:"flex",gap:8}}><Btn v="secondary" sz="sm">📊 Excel</Btn><Btn v="secondary" sz="sm">📄 PDF</Btn></div>
  </div>
  {ops.slice(0,3).map((o,i)=><Card key={i}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
      <div><span style={{fontFamily:"monospace",fontWeight:700,color:C.p700}}>AST-2026-{String(48-i).padStart(4,"0")}</span><span style={{marginLeft:10,fontSize:11,color:C.text3}}>Origen: {o.id} · {o.fecha}</span></div>
      <Badge color="green">Contabilizado</Badge>
    </div>
    <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
      <thead><tr>{["Cuenta DGII","Descripción","Debe RD$","Haber RD$"].map(h=><th key={h} style={{textAlign:"left",padding:"5px 8px",borderBottom:`1px solid ${C.border}`,fontSize:10,color:C.text3,fontWeight:500}}>{h}</th>)}</tr></thead>
      <tbody>
        <tr><td style={{padding:"6px 8px",borderBottom:`1px solid ${C.border}`,fontFamily:"monospace",fontSize:10,color:C.p700}}>1.1.1.02 Caja DOP</td><td style={{padding:"6px 8px",borderBottom:`1px solid ${C.border}`}}>Efectivo recibido</td><td style={{padding:"6px 8px",fontFamily:"monospace",textAlign:"right",color:C.g600,fontWeight:600}}>{fmt(o.entregado||0)}</td><td style={{padding:"6px 8px",fontFamily:"monospace",textAlign:"right"}}>—</td></tr>
        <tr><td style={{padding:"6px 8px",borderBottom:`1px solid ${C.border}`,fontFamily:"monospace",fontSize:10,color:C.p700}}>4.1.1.01 Spread FX</td><td style={{padding:"6px 8px",borderBottom:`1px solid ${C.border}`}}>Diferencial cambiario</td><td style={{padding:"6px 8px",fontFamily:"monospace",textAlign:"right"}}>—</td><td style={{padding:"6px 8px",fontFamily:"monospace",textAlign:"right",color:C.r600,fontWeight:600}}>{fmt((o.entregado||0)*0.008)}</td></tr>
      </tbody>
    </table>
  </Card>)}
</div>;

const FxReportes=({ops})=><div>
  <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
    <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Reportes FX</h2></div>
    <div style={{display:"flex",gap:8}}><Btn v="secondary" sz="sm">📊 Excel</Btn><Btn v="secondary" sz="sm">📄 PDF</Btn><Btn v="secondary" sz="sm">📋 CSV</Btn></div>
  </div>
  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
    <Stat label="Operaciones" value={ops.length}/>
    <Stat label="Vol. equiv. USD" value={`$${fmt(ops.reduce((a,o)=>a+o.usd,0))}`} color={C.p700}/>
    <Stat label="Compras" value={ops.filter(o=>o.tipo==="compra").length} color={C.g600}/>
    <Stat label="Ventas" value={ops.filter(o=>o.tipo==="venta").length} color={C.b600}/>
  </div>
  <Card><CardTitle>Historial completo</CardTitle>
    <Tbl cols={["Folio","Tipo","Moneda","Cliente","Recibido","Entregado","Tasa","Forma","Estado"]}
      rows={ops.map(o=>[
        <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{o.id}</span>,
        <Badge color={o.tipo==="compra"?"green":"blue"}>{o.tipo}</Badge>,
        o.moneda,o.nombre.split(" ").slice(0,2).join(" "),
        <span style={{fontFamily:"monospace"}}>{fmtM(o.recibido,o.monedaR)}</span>,
        <span style={{fontFamily:"monospace"}}>{fmtM(o.entregado,o.monedaE)}</span>,
        o.tasa,
        <Badge color={o.forma==="efectivo"?"amber":"blue"}>{o.forma}</Badge>,
        <Badge color={o.alerta?"amber":"green"}>{o.alerta?"Alerta":"OK"}</Badge>,
      ])}/>
  </Card>
</div>;

const FxBitacora=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Bitácora de auditoría</h2>
  <Alert type="info">Registro inalterable. Toda acción queda registrada con usuario, fecha, hora, IP y datos anteriores/posteriores.</Alert>
  <Card><Tbl cols={["Fecha/Hora","Usuario","Rol","Acción","Entidad","IP","Resultado"]} rows={[
    ["01/04/2026 09:42","Carlos Operador","Cajero","Operación completada","TXN-2026-0048","192.168.1.10",<Badge color="green">OK</Badge>],
    ["01/04/2026 08:30","Admin","Administrador","Actualización de tasa","USD/DOP","192.168.1.5",<Badge color="green">OK</Badge>],
    ["31/03/2026 15:10","Carlos Operador","Cajero","Operación completada","TXN-2026-0047","192.168.1.10",<Badge color="amber">Alerta</Badge>],
    ["31/03/2026 09:00","C. Oficial","Cumplimiento","Aprobación KYC","CLI-00142","192.168.1.8",<Badge color="green">OK</Badge>],
  ]}/>
  </Card>
</div>;

// ═══════════════════════════════════════════════════════════════════════════════
// FINANCIAL PLATFORM MODULES
// ═══════════════════════════════════════════════════════════════════════════════

const FinDashboard=()=>{
  const cartera=PRESTAMOS.reduce((a,p)=>a+p.saldo,0);
  const mora=PRESTAMOS.reduce((a,p)=>a+p.mora,0);
  const factoring=FACTURAS.reduce((a,f)=>a+f.financiado,0);
  const par30=PRESTAMOS.filter(p=>p.dias>=30).reduce((a,p)=>a+p.saldo,0);
  return <div>
    <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:4}}>Dashboard Financiero</h2>
    <p style={{fontSize:11,color:C.text3,marginBottom:16}}>ANTAA Financial Platform · Crédito | Factoring | Riesgo | Cumplimiento</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:14}}>
      <Stat label="Cartera total" value={`RD$ ${fmt(cartera)}`} color={C.p700} icon="🗂"/>
      <Stat label="Cartera en mora" value={`RD$ ${fmt(mora)}`} sub={`${pct(mora,cartera)}% de la cartera`} color={C.r600} icon="⚠️"/>
      <Stat label="Factoring activo" value={`RD$ ${fmt(factoring)}`} color={C.b600} icon="📄"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
      <Stat label="Préstamos vigentes" value={PRESTAMOS.filter(p=>p.estado==="vigente").length}/>
      <Stat label="PAR >30 días" value={`RD$ ${fmt(par30)}`} color={par30>0?C.r600:C.g600}/>
      <Stat label="Solicitudes activas" value={SOLICITUDES.filter(s=>s.estado==="en_analisis"||s.estado==="comite").length} color={C.a600}/>
      <Stat label="Alertas PLAFT" value={ALERTAS_PLAFT.filter(a=>a.estado==="nueva"||a.estado==="analisis").length} color={C.r600}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:14}}>
      <Card>
        <CardTitle>Cartera por estado</CardTitle>
        {[["Vigente",PRESTAMOS.filter(p=>p.estado==="vigente").reduce((a,p)=>a+p.saldo,0),C.g600],["En mora",PRESTAMOS.filter(p=>p.estado==="mora").reduce((a,p)=>a+p.saldo,0),C.a600],["Vencido",PRESTAMOS.filter(p=>p.estado==="vencido").reduce((a,p)=>a+p.saldo,0),C.r600]].map(([lbl,val,col])=><div key={lbl} style={{marginBottom:10}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:4}}><span>{lbl}</span><span style={{fontFamily:"monospace",fontWeight:600,color:col}}>RD$ {fmt(val)}</span></div>
          <Progress value={val} max={cartera} color={col}/>
        </div>)}
      </Card>
      <Card>
        <CardTitle>Indicadores clave</CardTitle>
        {[["Tasa mora",`${pct(mora,cartera)}%`,mora/cartera>.05?C.r600:C.g600],["Clientes activos",CLIENTES_FIN.filter(c=>c.estado==="aprobado").length,C.p700],["Solicitudes hoy","3",C.b600],["Desembolsos mes","RD$ 835K",C.g600]].map(([k,v,col])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
          <span style={{color:C.text3}}>{k}</span><span style={{fontWeight:600,color:col,fontFamily:"monospace"}}>{v}</span>
        </div>)}
      </Card>
    </div>
    <Alert type="warn">⚠️ <strong>{ALERTAS_PLAFT.filter(a=>a.estado==="nueva").length} alerta(s) PLAFT nuevas</strong> requieren revisión del Oficial de Cumplimiento.</Alert>
  </div>;
};

const FinClientes=()=>{
  const [sel,setSel]=useState(null);
  const [show,setShow]=useState(false);
  const badgeE=e=>({aprobado:"green",analisis:"blue",alto_riesgo:"red",rechazado:"red",suspendido:"amber",pendiente_kyc:"amber"}[e]||"gray");
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
      <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Clientes / KYC</h2><p style={{fontSize:11,color:C.text3}}>Expediente único del cliente · Cumplimiento integrado</p></div>
      <Btn onClick={()=>setShow(true)}>+ Nuevo cliente</Btn>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
      {[["Total",CLIENTES_FIN.length,null],["Aprobados",CLIENTES_FIN.filter(c=>c.estado==="aprobado").length,C.g600],["En análisis",CLIENTES_FIN.filter(c=>c.estado==="analisis").length,C.a600],["Alto riesgo",CLIENTES_FIN.filter(c=>c.estado==="alto_riesgo").length,C.r600]].map(([l,v,col])=><Stat key={l} label={l} value={v} color={col}/>)}
    </div>
    <Card>
      <Tbl cols={["ID","Nombre / Razón social","Tipo","Sector","Scoring","Riesgo","KYC","Estado","Ingresos"]}
        onRow={i=>setSel(CLIENTES_FIN[i])}
        rows={CLIENTES_FIN.map(c=>[
          <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{c.id}</span>,
          <span style={{fontWeight:500}}>{c.nombre}</span>,
          <Badge color={c.tipo==="fisica"?"blue":"purple"}>{c.tipo==="fisica"?"Física":"Jurídica"}</Badge>,
          c.sector,
          <Badge color={c.scoring==="A"?"green":c.scoring==="B"?"blue":c.scoring==="C"?"amber":"red"}>{c.scoring}</Badge>,
          <Badge color={c.riesgo==="bajo"?"green":c.riesgo==="medio"?"amber":"red"}>{c.riesgo}</Badge>,
          <Badge color={c.kyc==="vigente"?"green":c.kyc==="vencido"?"red":"amber"}>{c.kyc}</Badge>,
          <Badge color={badgeE(c.estado)}>{c.estado.replace("_"," ")}</Badge>,
          <span style={{fontFamily:"monospace",fontSize:11}}>RD$ {fmt(c.ingresos)}</span>,
        ])}/>
    </Card>
    {sel&&<Modal title={`Expediente — ${sel.nombre}`} onClose={()=>setSel(null)} width={680}>
      <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:12,marginBottom:14,padding:12,background:C.p100,borderRadius:8}}>
        <div><div style={{fontSize:15,fontWeight:700,color:C.text}}>{sel.nombre}</div><div style={{fontSize:11,color:C.text3,marginTop:2}}>{sel.id} · {sel.rnc||sel.cedula} · {sel.tipo==="fisica"?"Persona física":"Persona jurídica"}</div></div>
        <div style={{display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end"}}>
          <Badge color={sel.estado==="aprobado"?"green":sel.estado==="alto_riesgo"?"red":"amber"}>{sel.estado.replace("_"," ")}</Badge>
          <Badge color={sel.riesgo==="bajo"?"green":sel.riesgo==="medio"?"amber":"red"}>Riesgo {sel.riesgo}</Badge>
          {sel.pep&&<Badge color="red">⚠️ PEP</Badge>}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:12}}>
        {[["Sector",sel.sector],["Scoring crédito",sel.scoring],["KYC",sel.kyc],["Ingresos mensuales",`RD$ ${fmt(sel.ingresos)}`],["Deuda actual",`RD$ ${fmt(sel.deuda)}`],["Ratio deuda/ingreso",`${pct(sel.deuda,sel.ingresos)}%`]].map(([k,v])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
          <span style={{color:C.text3}}>{k}</span><span style={{fontWeight:500,fontFamily:"monospace"}}>{v}</span>
        </div>)}
      </div>
      <div style={{marginBottom:12}}>
        <div style={{fontSize:10,fontWeight:700,color:C.text3,letterSpacing:".07em",textTransform:"uppercase",marginBottom:8}}>Productos activos</div>
        {PRESTAMOS.filter(p=>p.cliente===sel.id).map(p=><div key={p.id} style={{background:C.gray50,borderRadius:8,padding:10,marginBottom:6,border:`1px solid ${C.border}`,fontSize:11}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontFamily:"monospace",color:C.p700,fontWeight:600}}>{p.id}</span><Badge color={p.estado==="vigente"?"green":p.estado==="mora"?"amber":"red"}>{p.estado}</Badge></div>
          <div style={{color:C.text3,marginTop:2}}>Saldo: RD$ {fmt(p.saldo)} · Cuota: RD$ {fmt(p.cuota)}</div>
        </div>)}
        {FACTURAS.filter(f=>f.cedente===sel.id).map(f=><div key={f.id} style={{background:C.gray50,borderRadius:8,padding:10,marginBottom:6,border:`1px solid ${C.border}`,fontSize:11}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontFamily:"monospace",color:C.b700,fontWeight:600}}>{f.id}</span><Badge color="blue">Factoring</Badge></div>
          <div style={{color:C.text3,marginTop:2}}>Deudor: {f.deudor} · Monto: RD$ {fmt(f.monto)}</div>
        </div>)}
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {sel.estado==="analisis"&&<><Btn v="primary" sz="sm">✓ Aprobar KYC</Btn><Btn v="danger" sz="sm">✗ Rechazar</Btn></>}
        <Btn v="secondary" sz="sm">✏️ Editar expediente</Btn>
        <Btn v="secondary" sz="sm">📎 Documentos</Btn>
        <Btn v="secondary" sz="sm">🛡 Evaluación PLAFT</Btn>
      </div>
    </Modal>}
    {show&&<Modal title="Nuevo cliente" onClose={()=>setShow(false)} width={620}>
      <Alert type="info">El cliente iniciará en estado "Prospecto". Requiere aprobación del Oficial de Cumplimiento para operar.</Alert>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label="Tipo de persona" req><Sel><option>Persona física</option><option>Persona jurídica</option></Sel></Field>
        <Field label="Nombre completo / Razón social" req><Input placeholder="Nombre o razón social"/></Field>
        <Field label="Tipo de documento" req><Sel><option>Cédula dominicana</option><option>Pasaporte</option><option>RNC</option></Sel></Field>
        <Field label="No. de documento" req><Input placeholder="Número"/></Field>
        <Field label="Sector económico" req><Sel><option>Comercio</option><option>Servicios</option><option>Importación/Exportación</option><option>Construcción</option><option>Manufactura</option><option>Otro</option></Sel></Field>
        <Field label="Ingresos mensuales" req><Input type="number" placeholder="RD$"/></Field>
        <Field label="Origen de fondos" req><Input placeholder="Fuente principal de ingresos"/></Field>
        <Field label="Propósito de la relación" req><Input placeholder="Propósito declarado"/></Field>
        <Field label="Condición PEP"><Sel><option>No es PEP</option><option>PEP nacional</option><option>PEP extranjero</option><option>Familiar de PEP</option></Sel></Field>
        <Field label="Nivel de riesgo inicial"><Sel><option>Bajo</option><option>Medio</option><option>Alto</option></Sel></Field>
      </div>
      <div style={{display:"flex",gap:8,marginTop:8}}><Btn v="secondary" onClick={()=>setShow(false)}>Cancelar</Btn><Btn onClick={()=>setShow(false)}>Guardar expediente</Btn></div>
    </Modal>}
  </div>;
};

const FinPlaft=()=>{
  const [sel,setSel]=useState(null);
  return <div>
    <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:4}}>Cumplimiento / PLAFT</h2>
    <p style={{fontSize:11,color:C.text3,marginBottom:16}}>Ley 155-17 · Enfoque basado en riesgos · UAF · Debida diligencia</p>
    <Alert type="danger">🔒 Módulo restringido. El expediente de cumplimiento es confidencial. El sistema no revelará al cliente que una operación ha sido objeto de análisis o reporte.</Alert>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
      <Stat label="Alertas nuevas" value={ALERTAS_PLAFT.filter(a=>a.estado==="nueva").length} color={C.r600}/>
      <Stat label="En análisis" value={ALERTAS_PLAFT.filter(a=>a.estado==="analisis").length} color={C.a600}/>
      <Stat label="Clientes PEP" value={CLIENTES_FIN.filter(c=>c.pep).length} color={C.r600}/>
      <Stat label="KYC vencidos" value={CLIENTES_FIN.filter(c=>c.kyc==="vencido").length} color={C.a600}/>
    </div>
    <Card>
      <CardTitle>Alertas PLAFT activas</CardTitle>
      <Tbl cols={["ID","Fecha","Tipo de alerta","Cliente","Riesgo","Estado","Asignado","Acción"]}
        rows={ALERTAS_PLAFT.map(a=>[
          <span style={{fontFamily:"monospace",fontSize:10,color:C.r700}}>{a.id}</span>,
          a.fecha,
          <span style={{fontWeight:500,fontSize:11}}>{a.tipo}</span>,
          a.nombre,
          <Badge color={a.riesgo==="alto"?"red":"amber"}>{a.riesgo}</Badge>,
          <Badge color={a.estado==="nueva"?"red":a.estado==="analisis"?"amber":"green"}>{a.estado.replace("_"," ")}</Badge>,
          a.asignado,
          <Btn sz="sm" onClick={()=>setSel(a)}>Revisar</Btn>,
        ])}/>
    </Card>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
      <Card>
        <CardTitle>Clientes por nivel de riesgo</CardTitle>
        {[["Bajo",C.g600],["Medio",C.a600],["Alto",C.r600]].map(([r,col])=>{
          const cnt=CLIENTES_FIN.filter(c=>c.riesgo===r.toLowerCase()).length;
          return <div key={r} style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:4}}><span>{r}</span><span style={{fontFamily:"monospace",fontWeight:600,color:col}}>{cnt}</span></div>
            <Progress value={cnt} max={CLIENTES_FIN.length} color={col}/>
          </div>;
        })}
      </Card>
      <Card>
        <CardTitle>Matriz de obligaciones regulatorias</CardTitle>
        {[["Ley 155-17 PLAFT","Obligación legal","green"],["Reportes UAF","Req. UAF/PLAFT","blue"],["Due Diligence SIB","Buena práctica adoptada","purple"],["Política interna ANTAA","Política interna","gray"]].map(([n,t,col])=><div key={n} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
          <span style={{color:C.text3}}>{n}</span><Badge color={col}>{t}</Badge>
        </div>)}
      </Card>
    </div>
    {sel&&<Modal title={`Alerta PLAFT — ${sel.id}`} onClose={()=>setSel(null)}>
      <div style={{background:C.r100,border:`1px solid ${C.r200}`,borderRadius:8,padding:12,marginBottom:14}}>
        <div style={{fontSize:13,fontWeight:700,color:C.r700,marginBottom:4}}>⚠️ {sel.tipo}</div>
        <div style={{fontSize:11,color:C.text2,lineHeight:1.6}}>Cliente: <strong>{sel.nombre}</strong><br/>Descripción: {sel.descripcion}</div>
      </div>
      <Field label="Decisión del Oficial de Cumplimiento"><Sel>
        <option>Seleccionar...</option>
        <option>Operación justificada — cerrar alerta</option>
        <option>Requiere información adicional</option>
        <option>Escalar a análisis de inusualidad</option>
        <option>Preparar información para ROS</option>
        <option>Bloquear cliente preventivamente</option>
      </Sel></Field>
      <Field label="Documentación y justificación"><textarea style={{width:"100%",minHeight:80,padding:"8px 10px",fontSize:12,border:`1px solid ${C.gray200}`,borderRadius:7,fontFamily:"inherit",resize:"vertical",boxSizing:"border-box"}} placeholder="Documente su análisis y decisión..."/></Field>
      <Alert type="warn">Esta decisión quedará registrada en la bitácora inalterable de auditoría.</Alert>
      <div style={{display:"flex",gap:8}}><Btn v="secondary" onClick={()=>setSel(null)}>Cancelar</Btn><Btn onClick={()=>setSel(null)}>Registrar decisión</Btn></div>
    </Modal>}
  </div>;
};

const FinSolicitudes=()=>{
  const [show,setShow]=useState(false);
  const [sel,setSel]=useState(null);
  const badgeS=e=>({en_analisis:"blue",aprobado:"green",comite:"purple",pendiente_docs:"amber",rechazado:"red"}[e]||"gray");
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
      <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Solicitudes de crédito</h2><p style={{fontSize:11,color:C.text3}}>Flujo: Solicitud → Scoring → Análisis → Comité → Aprobación</p></div>
      <Btn onClick={()=>setShow(true)}>+ Nueva solicitud</Btn>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
      {[["En análisis",SOLICITUDES.filter(s=>s.estado==="en_analisis").length,C.b600],["En comité",SOLICITUDES.filter(s=>s.estado==="comite").length,C.p700],["Aprobadas",SOLICITUDES.filter(s=>s.estado==="aprobado").length,C.g600],["Pendiente docs",SOLICITUDES.filter(s=>s.estado==="pendiente_docs").length,C.a600]].map(([l,v,col])=><Stat key={l} label={l} value={v} color={col}/>)}
    </div>
    <Card>
      <Tbl cols={["Folio","Fecha","Cliente","Producto","Monto","Plazo","Tasa","Scoring","Analista","Estado"]}
        onRow={i=>setSel(SOLICITUDES[i])}
        rows={SOLICITUDES.map(s=>[
          <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{s.id}</span>,
          s.fecha,s.nombre,s.producto,
          <span style={{fontFamily:"monospace"}}>RD$ {fmt(s.monto)}</span>,
          `${s.plazo}m`,`${s.tasa}%`,
          <Badge color={s.scoring==="A"?"green":s.scoring==="B"?"blue":s.scoring==="C"?"amber":"red"}>{s.scoring}</Badge>,
          s.analista,
          <Badge color={badgeS(s.estado)}>{s.estado.replace("_"," ")}</Badge>,
        ])}/>
    </Card>
    {sel&&<Modal title={`Solicitud — ${sel.id}`} onClose={()=>setSel(null)} width={640}>
      <div style={{background:C.p100,borderRadius:8,padding:12,marginBottom:14}}>
        <div style={{fontSize:14,fontWeight:700,color:C.text}}>{sel.nombre}</div>
        <div style={{fontSize:11,color:C.text3,marginTop:2}}>{sel.id} · {sel.fecha} · {sel.producto}</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:14}}>
        {[["Monto solicitado",`RD$ ${fmt(sel.monto)}`],["Plazo",`${sel.plazo} meses`],["Tasa propuesta",`${sel.tasa}%`],["Scoring",sel.scoring],["Analista",sel.analista],["Estado",sel.estado.replace("_"," ")]].map(([k,v])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
          <span style={{color:C.text3}}>{k}</span><span style={{fontWeight:500}}>{v}</span>
        </div>)}
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {sel.estado==="en_analisis"&&<><Btn sz="sm">✓ Aprobar</Btn><Btn v="danger" sz="sm">✗ Rechazar</Btn><Btn v="secondary" sz="sm">→ Enviar a comité</Btn></>}
        {sel.estado==="comite"&&<><Btn sz="sm">✓ Voto favorable</Btn><Btn v="danger" sz="sm">✗ Voto negativo</Btn></>}
        <Btn v="secondary" sz="sm">📝 Ver análisis</Btn>
      </div>
    </Modal>}
    {show&&<Modal title="Nueva solicitud de crédito" onClose={()=>setShow(false)} width={620}>
      <Alert type="info">Solo se permiten solicitudes de clientes con KYC aprobado y cumplimiento vigente.</Alert>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label="Cliente (ID o nombre)" req><Input placeholder="CLF-XXX o buscar por nombre"/></Field>
        <Field label="Producto" req><Sel><option>Préstamo Empresarial</option><option>Préstamo MIPYME</option><option>Consumo</option><option>Nómina</option><option>Garantía vehicular</option><option>Garantía inmobiliaria</option><option>Línea de crédito</option></Sel></Field>
        <Field label="Monto solicitado (RD$)" req><Input type="number" placeholder="0.00"/></Field>
        <Field label="Plazo (meses)" req><Input type="number" placeholder="12"/></Field>
        <Field label="Tasa propuesta (%)" req><Input type="number" placeholder="18.00"/></Field>
        <Field label="Frecuencia de pago"><Sel><option>Mensual</option><option>Quincenal</option><option>Semanal</option></Sel></Field>
        <Field label="Destino del crédito" req><Input placeholder="Ej: Capital de trabajo, compra de equipo..."/></Field>
        <Field label="Fuente de pago" req><Input placeholder="Ej: Ingresos operativos, nómina..."/></Field>
      </div>
      <div style={{display:"flex",gap:8,marginTop:8}}><Btn v="secondary" onClick={()=>setShow(false)}>Cancelar</Btn><Btn onClick={()=>setShow(false)}>Registrar solicitud</Btn></div>
    </Modal>}
  </div>;
};

const FinAnalisis=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Análisis de crédito</h2>
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
    <Card>
      <CardTitle>Scoring de crédito — SOL-2026-0018</CardTitle>
      <Alert type="info">Metodología configurable · Versión 2.1 · Vigente desde 01/01/2026</Alert>
      {[["Comportamiento crediticio",85,C.g600],["Capacidad de pago",78,C.g600],["Estabilidad de ingresos",72,C.b600],["Nivel de endeudamiento",65,C.a600],["Garantías disponibles",90,C.g600],["Antigüedad del cliente",60,C.a600]].map(([f,v,col])=><div key={f} style={{marginBottom:10}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:4}}><span style={{color:C.text3}}>{f}</span><span style={{fontWeight:600,color:col}}>{v}/100</span></div>
        <Progress value={v} max={100} color={col}/>
      </div>)}
      <Divider/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:12,fontWeight:600,color:C.text}}>Scoring total</span>
        <div style={{textAlign:"right"}}><div style={{fontSize:28,fontWeight:700,color:C.g600,fontFamily:"monospace"}}>75</div><Badge color="green">Clasificación A</Badge></div>
      </div>
    </Card>
    <Card>
      <CardTitle>Capacidad de pago</CardTitle>
      {[["Ingresos fijos","RD$ 850,000",C.g600],["Otros ingresos","RD$ 0",C.text3],["Gastos operativos","RD$ 320,000",C.r600],["Deuda financiera actual","RD$ 120,000",C.r600],["Cuota propuesta","RD$ 24,500",C.a600],["Servicio total de deuda","RD$ 144,500",C.r600]].map(([k,v,col])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
        <span style={{color:C.text3}}>{k}</span><span style={{fontWeight:600,color:col,fontFamily:"monospace"}}>{v}</span>
      </div>)}
      <Divider/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0"}}>
        <span style={{fontSize:12,fontWeight:600}}>Ingreso disponible</span>
        <span style={{fontSize:16,fontWeight:700,color:C.g600,fontFamily:"monospace"}}>RD$ 385,500</span>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",fontSize:11}}><span style={{color:C.text3}}>Ratio endeudamiento</span><span style={{fontWeight:600,color:C.g600}}>17%</span></div>
      <div style={{marginTop:10,padding:10,background:C.g100,borderRadius:8,border:`1px solid ${C.g200}`,fontSize:12,fontWeight:700,color:C.g700,textAlign:"center"}}>✓ Capacidad de pago: ADECUADA</div>
    </Card>
  </div>
  <Card>
    <CardTitle>Indicadores financieros (empresa)</CardTitle>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
      {[["DSCR","3.2x","green"],["Apalancamiento","0.18","green"],["Liquidez corriente","1.85","green"],["Capital de trabajo","RD$ 420K","green"]].map(([k,v,col])=><Stat key={k} label={k} value={v} color={C[col==="green"?"g600":"r600"]}/>)}
    </div>
  </Card>
</div>;

const FinComite=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Comité & Aprobaciones</h2>
  <Alert type="info">Niveles de atribución configurables. Toda decisión queda registrada con votos, comentarios y justificación.</Alert>
  <Card>
    <CardTitle>Matriz de atribuciones</CardTitle>
    <Tbl cols={["Nivel","Monto","Aprobador","Requerimiento"]} rows={[
      ["Automatizado","Hasta RD$ 30,000","Sistema",<Badge color="green">Política cumplida</Badge>],
      ["Analista de Crédito","Hasta RD$ 1,000,000","M. Analista",<Badge color="blue">Scoring ≥ B</Badge>],
      ["Comité de Crédito","RD$ 1M - RD$ 3M","3 miembros",<Badge color="purple">Quórum 2/3</Badge>],
      ["Gerencia","Más de RD$ 3M","Gerente General",<Badge color="red">Aprobación especial</Badge>],
    ]}/>
  </Card>
  <Card>
    <CardTitle>Solicitudes en comité</CardTitle>
    {SOLICITUDES.filter(s=>s.estado==="comite").map(s=><div key={s.id} style={{background:C.gray50,borderRadius:8,padding:12,marginBottom:8,border:`1px solid ${C.border}`}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
        <div><div style={{fontWeight:600,fontSize:13}}>{s.nombre}</div><div style={{fontSize:11,color:C.text3}}>{s.id} · {s.producto} · RD$ {fmt(s.monto)}</div></div>
        <Badge color="purple">En comité</Badge>
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <Btn v="success" sz="sm">✓ Voto favorable</Btn>
        <Btn v="danger" sz="sm">✗ Voto negativo</Btn>
        <Btn v="secondary" sz="sm">↩ Devolver a análisis</Btn>
        <Btn v="secondary" sz="sm">⚠️ Aprobar con condiciones</Btn>
      </div>
    </div>)}
  </Card>
  <Card>
    <CardTitle>Excepciones de crédito</CardTitle>
    <Alert type="warn">Principio "No exception without trace": toda excepción requiere justificación, mitigantes y aprobación superior.</Alert>
    <Tbl cols={["Solicitud","Tipo de excepción","Justificación","Mitigante","Aprobador","Estado"]} rows={[
      ["SOL-2026-0016","Scoring inferior","Cliente PEP con historial impecable","Garantía vehicular 152%","Comité",<Badge color="amber">En revisión</Badge>],
    ]}/>
  </Card>
</div>;

const FinPrestamos=()=>{
  const [sel,setSel]=useState(null);
  const badgeE=e=>({vigente:"green",mora:"amber",vencido:"red",cancelado:"gray"}[e]||"gray");
  const carteraTotal=PRESTAMOS.reduce((a,p)=>a+p.saldo,0);
  const moraTotal=PRESTAMOS.reduce((a,p)=>a+p.mora,0);
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
      <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Préstamos</h2><p style={{fontSize:11,color:C.text3}}>Administración de cartera activa</p></div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
      <Stat label="Cartera vigente" value={`RD$ ${fmt(carteraTotal)}`} color={C.p700}/>
      <Stat label="En mora" value={`RD$ ${fmt(moraTotal)}`} color={C.r600}/>
      <Stat label="Préstamos activos" value={PRESTAMOS.filter(p=>p.estado!=="cancelado").length}/>
      <Stat label="Índice de mora" value={`${pct(moraTotal,carteraTotal)}%`} color={C.a600}/>
    </div>
    <Card>
      <Tbl cols={["ID","Cliente","Producto","Saldo","Cuota","Próx. venc.","Mora","Días","Estado"]}
        onRow={i=>setSel(PRESTAMOS[i])}
        rows={PRESTAMOS.map(p=>[
          <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{p.id}</span>,
          p.nombre.split(" ").slice(0,2).join(" "),
          p.producto,
          <span style={{fontFamily:"monospace",fontSize:11,fontWeight:600}}>RD$ {fmt(p.saldo)}</span>,
          <span style={{fontFamily:"monospace",fontSize:11}}>RD$ {fmt(p.cuota)}</span>,
          p.prox,
          p.mora>0?<span style={{fontFamily:"monospace",fontSize:11,color:C.r600,fontWeight:600}}>RD$ {fmt(p.mora)}</span>:<Badge color="green">Al día</Badge>,
          p.dias>0?<Badge color={p.dias>30?"red":"amber"}>{p.dias}d</Badge>:"—",
          <Badge color={badgeE(p.estado)}>{p.estado}</Badge>,
        ])}/>
    </Card>
    {sel&&<Modal title={`Préstamo — ${sel.id}`} onClose={()=>setSel(null)} width={640}>
      <div style={{background:C.p100,borderRadius:8,padding:12,marginBottom:14}}>
        <div style={{fontSize:14,fontWeight:700}}>{sel.nombre}</div>
        <div style={{fontSize:11,color:C.text3,marginTop:2}}>{sel.id} · {sel.producto}</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:14}}>
        {[["Monto original",`RD$ ${fmt(sel.monto)}`],["Saldo actual",`RD$ ${fmt(sel.saldo)}`],["Cuota mensual",`RD$ ${fmt(sel.cuota)}`],["Tasa",`${sel.tasa}% anual`],["Plazo",`${sel.plazo} meses`],["Mora acumulada",sel.mora>0?`RD$ ${fmt(sel.mora)}`:"Sin mora"],["Días de atraso",sel.dias>0?`${sel.dias} días`:"Al día"],["Próx. vencimiento",sel.prox]].map(([k,v])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
          <span style={{color:C.text3}}>{k}</span><span style={{fontWeight:500,fontFamily:"monospace"}}>{v}</span>
        </div>)}
      </div>
      <div style={{marginBottom:14}}>
        <div style={{fontSize:10,color:C.text3,fontWeight:700,letterSpacing:".07em",textTransform:"uppercase",marginBottom:8}}>Progreso de pago</div>
        <Progress value={sel.monto-sel.saldo} max={sel.monto} color={C.g600}/>
        <div style={{fontSize:10,color:C.text3,marginTop:4}}>RD$ {fmt(sel.monto-sel.saldo)} pagado de RD$ {fmt(sel.monto)} ({pct(sel.monto-sel.saldo,sel.monto)}%)</div>
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <Btn sz="sm">💰 Registrar pago</Btn>
        <Btn v="secondary" sz="sm">📋 Tabla de amortización</Btn>
        <Btn v="secondary" sz="sm">🔄 Reestructurar</Btn>
        <Btn v="secondary" sz="sm">📄 Generar estado</Btn>
      </div>
    </Modal>}
  </div>;
};

const FinFactoring=()=>{
  const [show,setShow]=useState(false);
  const [calc,setCalc]=useState({nominal:320000,pct:90,tasa:18,dias:30,comision:1.5});
  const anticipo=+(calc.nominal*calc.pct/100).toFixed(2);
  const reserva=calc.nominal-anticipo;
  const descuento=+(anticipo*calc.tasa/100*calc.dias/360).toFixed(2);
  const comisionM=+(calc.nominal*calc.comision/100).toFixed(2);
  const neto=+(anticipo-descuento-comisionM).toFixed(2);
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
      <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Factoring</h2><p style={{fontSize:11,color:C.text3}}>Con recurso · Sin recurso · Línea de factoring · ANTAA no acepta facturas del gobierno ni de personas físicas</p></div>
      <Btn onClick={()=>setShow(true)}>+ Nueva factura</Btn>
    </div>
    <Alert type="info">Política ANTAA: Financiamiento máximo 90% · Fondo de reserva configurable · Solo facturas de bienes/servicios entre empresas · Evaluación obligatoria del cedente y deudor.</Alert>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
      <Card>
        <CardTitle>Calculadora de factoring</CardTitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
          <Field label="Valor nominal (RD$)"><Input type="number" value={calc.nominal} onChange={e=>setCalc(p=>({...p,nominal:+e.target.value}))}/></Field>
          <Field label="% a financiar"><Input type="number" value={calc.pct} onChange={e=>setCalc(p=>({...p,pct:+e.target.value}))}/></Field>
          <Field label="Tasa anual (%)"><Input type="number" value={calc.tasa} onChange={e=>setCalc(p=>({...p,tasa:+e.target.value}))}/></Field>
          <Field label="Días al vencimiento"><Input type="number" value={calc.dias} onChange={e=>setCalc(p=>({...p,dias:+e.target.value}))}/></Field>
          <Field label="Comisión (%)"><Input type="number" value={calc.comision} onChange={e=>setCalc(p=>({...p,comision:+e.target.value}))}/></Field>
        </div>
        <div style={{background:C.p100,borderRadius:8,padding:12,border:`1px solid ${C.gray200}`}}>
          {[["Valor nominal","RD$ "+fmt(calc.nominal),null],["Anticipo ("+calc.pct+"%)","RD$ "+fmt(anticipo),C.g600],["Fondo de reserva","RD$ "+fmt(reserva),C.text3],["Descuento financiero","RD$ "+fmt(descuento),C.r600],["Comisión ANTAA","RD$ "+fmt(comisionM),C.r600],["","",""],["Neto entregado","RD$ "+fmt(neto),C.p700]].map(([k,v,col],i)=>k?<div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:i===5?"2px solid "+C.border:"1px solid "+C.border,fontSize:11+(i===6?1:0),fontWeight:i===6?700:400}}>
            <span style={{color:C.text3}}>{k}</span><span style={{fontFamily:"monospace",color:col||C.text}}>{v}</span>
          </div>:null)}
          <div style={{fontSize:9,color:C.text3,marginTop:8}}>Fórmula: Anticipo × Tasa × Días / 360</div>
        </div>
      </Card>
      <Card>
        <CardTitle>Facturas registradas</CardTitle>
        {FACTURAS.map(f=><div key={f.id} style={{background:C.gray50,borderRadius:8,padding:10,marginBottom:8,border:`1px solid ${C.border}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
            <span style={{fontFamily:"monospace",fontSize:10,color:C.b700,fontWeight:700}}>{f.id}</span>
            <Badge color={f.estado==="aprobado"?"green":f.estado==="validacion"?"blue":"amber"}>{f.estado}</Badge>
          </div>
          <div style={{fontSize:11,color:C.text2,fontWeight:500}}>{f.cedNombre}</div>
          <div style={{fontSize:10,color:C.text3}}>Deudor: {f.deudor} · NCF: {f.ncf}</div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:11}}>
            <span style={{color:C.text3}}>Monto: <strong style={{fontFamily:"monospace",color:C.text}}>RD$ {fmt(f.monto)}</strong></span>
            <span style={{color:C.text3}}>Vence: {f.vence}</span>
          </div>
          {f.financiado>0&&<div style={{marginTop:4}}>
            <Progress value={f.financiado} max={f.monto} color={C.g600}/>
            <div style={{fontSize:9,color:C.text3,marginTop:2}}>Financiado: RD$ {fmt(f.financiado)}</div>
          </div>}
        </div>)}
      </Card>
    </div>
    {show&&<Modal title="Registrar nueva factura" onClose={()=>setShow(false)} width={640}>
      <Alert type="warn">Se verificará que: la factura no haya sido financiada antes, el NCF sea válido, el deudor sea una empresa constituida, y no haya notas de crédito asociadas.</Alert>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label="Cedente (cliente ANTAA)" req><Input placeholder="CLF-XXX o buscar"/></Field>
        <Field label="Tipo de factoring" req><Sel><option>Con recurso</option><option>Sin recurso</option><option>Línea de factoring</option></Sel></Field>
        <Field label="Deudor (empresa)" req><Input placeholder="Razón social del deudor"/></Field>
        <Field label="RNC del deudor" req><Input placeholder="1-XX-XXXXX-X"/></Field>
        <Field label="Número de factura" req><Input placeholder="No. de factura"/></Field>
        <Field label="NCF / e-CF" req><Input placeholder="B01 / E01..."/></Field>
        <Field label="Fecha de la factura" req><Input type="date"/></Field>
        <Field label="Fecha de vencimiento" req><Input type="date"/></Field>
        <Field label="Monto sin impuestos (RD$)" req><Input type="number" placeholder="0.00"/></Field>
        <Field label="ITBIS (RD$)"><Input type="number" placeholder="0.00"/></Field>
        <Field label="Monto total (RD$)" req><Input type="number" placeholder="0.00"/></Field>
        <Field label="Orden de compra / Contrato"><Input placeholder="Referencia"/></Field>
      </div>
      <div style={{display:"flex",gap:8,marginTop:8}}><Btn v="secondary" onClick={()=>setShow(false)}>Cancelar</Btn><Btn onClick={()=>setShow(false)}>Registrar factura</Btn></div>
    </Modal>}
  </div>;
};

const FinLineas=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Líneas de crédito</h2>
  <Card>
    <Tbl cols={["ID","Cliente","Límite","Utilizado","Disponible","Vence","Estado"]} rows={[
      ["LDC-001","Carlos Empresas, SRL",<span style={{fontFamily:"monospace"}}>RD$ 1,500,000</span>,<span style={{fontFamily:"monospace",color:C.r600}}>RD$ 487,500</span>,<span style={{fontFamily:"monospace",color:C.g600}}>RD$ 1,012,500</span>,"31/12/2026",<Badge color="green">Activa</Badge>],
    ]}/>
  </Card>
  <Alert type="info">Las líneas de crédito permiten múltiples disposiciones dentro del límite aprobado. Cada disposición genera su propio contrato y tabla de amortización.</Alert>
</div>;

const FinContratos=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Contratos y documentos</h2>
  <Alert type="info">Los contratos se generan automáticamente al aprobar. Los documentos firmados quedan bloqueados con hash de verificación.</Alert>
  <Card>
    <Tbl cols={["ID","Tipo","Cliente","Operación","Versión","Firmado","Hash","Estado"]} rows={[
      ["DOC-001","Contrato de préstamo","Carlos Empresas, SRL","PRE-2026-0012","v1",<Badge color="green">✓ Firmado</Badge>,"abc123...",<Badge color="green">Vigente</Badge>],
      ["DOC-002","Pagaré","Carlos Empresas, SRL","PRE-2026-0012","v1",<Badge color="green">✓ Firmado</Badge>,"def456...",<Badge color="green">Vigente</Badge>],
      ["DOC-003","Contrato de factoring","Carlos Empresas, SRL","FAC-001","v1",<Badge color="green">✓ Firmado</Badge>,"ghi789...",<Badge color="green">Vigente</Badge>],
      ["DOC-004","Autorización débito","Ana Martínez","PRE-2026-0009","v1",<Badge color="green">✓ Firmado</Badge>,"jkl012...",<Badge color="green">Vigente</Badge>],
    ]}/>
  </Card>
  <div style={{display:"flex",gap:8,marginTop:8}}>
    {["📝 Generar contrato","📄 Tabla de amortización","✏️ Pagaré","🔐 Autorización de débito"].map(a=><Btn key={a} v="secondary">{a}</Btn>)}
  </div>
</div>;

const FinDesembolsos=()=>{
  const checklist=[
    {ok:true,label:"KYC aprobado y vigente"},
    {ok:true,label:"Cumplimiento / PLAFT aprobado"},
    {ok:true,label:"Crédito aprobado por nivel competente"},
    {ok:true,label:"Contrato de préstamo firmado"},
    {ok:true,label:"Pagaré firmado"},
    {ok:false,label:"Garantías completas y registradas"},
    {ok:true,label:"Cuenta bancaria validada"},
    {ok:true,label:"Tabla de amortización entregada"},
    {ok:false,label:"Condiciones precedentes cumplidas"},
  ];
  const todo=checklist.every(c=>c.ok);
  return <div>
    <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Desembolsos</h2>
    <Alert type="warn">El sistema bloqueará el desembolso mientras exista algún requisito pendiente. No se puede saltear pasos.</Alert>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
      <Card>
        <CardTitle>Checklist de desembolso — PRE-2026-0012</CardTitle>
        {checklist.map((c,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
          <span style={{fontSize:16}}>{c.ok?"✅":"❌"}</span>
          <span style={{color:c.ok?C.text2:C.r700,fontWeight:c.ok?400:500}}>{c.label}</span>
          {!c.ok&&<Badge color="red">Pendiente</Badge>}
        </div>)}
        <div style={{marginTop:14}}>
          <Btn disabled={!todo} full>
            {todo?"💸 Ejecutar desembolso":"⛔ Requisitos pendientes"}
          </Btn>
        </div>
      </Card>
      <Card>
        <CardTitle>Historial de desembolsos</CardTitle>
        <Tbl compact cols={["Fecha","Préstamo","Cliente","Monto","Forma","Estado"]} rows={[
          ["28/03/2026","PRE-2026-0012","Carlos Empresas","RD$ 500,000","Transferencia",<Badge color="green">Desembolsado</Badge>],
          ["20/03/2026","PRE-2026-0009","Ana Martínez","RD$ 85,000","Transferencia",<Badge color="green">Desembolsado</Badge>],
        ]}/>
        <Alert type="info" style={{marginTop:8}}>Quien desembolsa no puede conciliar el mismo desembolso (segregación de funciones).</Alert>
      </Card>
    </div>
  </div>;
};

const FinCartera=()=>{
  const total=PRESTAMOS.reduce((a,p)=>a+p.saldo,0);
  const mora=PRESTAMOS.reduce((a,p)=>a+p.mora,0);
  return <div>
    <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Cartera</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
      <Stat label="Capital vigente" value={`RD$ ${fmt(total-mora)}`} color={C.g600}/>
      <Stat label="Capital vencido" value={`RD$ ${fmt(mora)}`} color={C.r600}/>
      <Stat label="Factoring activo" value={`RD$ ${fmt(FACTURAS.reduce((a,f)=>a+f.financiado,0))}`} color={C.b600}/>
      <Stat label="PAR >30 días" value={`${pct(PRESTAMOS.filter(p=>p.dias>=30).reduce((a,p)=>a+p.saldo,0),total)}%`} color={C.a600}/>
    </div>
    <Card>
      <CardTitle>Cartera activa — clasificación interna</CardTitle>
      <Alert type="info">Metodología prudencial interna ANTAA inspirada en estándares SIB, salvo que exista obligación regulatoria directa.</Alert>
      <Tbl cols={["ID","Cliente","Producto","Saldo","Mora","Días","Clasificación","Estado"]}
        rows={PRESTAMOS.map(p=>[
          <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{p.id}</span>,
          p.nombre.split(" ").slice(0,2).join(" "),
          p.producto,
          <span style={{fontFamily:"monospace",fontWeight:600}}>RD$ {fmt(p.saldo)}</span>,
          p.mora>0?<span style={{fontFamily:"monospace",color:C.r600}}>RD$ {fmt(p.mora)}</span>:"—",
          p.dias>0?<Badge color={p.dias>30?"red":"amber"}>{p.dias}d</Badge>:"—",
          <Badge color={p.dias===0?"green":p.dias<30?"blue":p.dias<60?"amber":"red"}>{p.dias===0?"A":p.dias<30?"B":p.dias<60?"C":"D"}</Badge>,
          <Badge color={p.estado==="vigente"?"green":p.estado==="mora"?"amber":"red"}>{p.estado}</Badge>,
        ])}/>
    </Card>
  </div>;
};

const FinCobranza=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Cobranza</h2>
  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:14}}>
    {[["Preventiva",0,C.g600],["Temprana",1,C.a600],["Administrativa/Intensiva",1,C.r600]].map(([e,v,col])=><Stat key={e} label={e} value={v} color={col}/>)}
  </div>
  <Card>
    <CardTitle>Casos activos de cobranza</CardTitle>
    <Tbl cols={["Préstamo","Cliente","Etapa","Días mora","Saldo moroso","Último contacto","Próx. seguimiento","Acción"]}
      rows={PRESTAMOS.filter(p=>p.mora>0).map(p=>[
        <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{p.id}</span>,
        p.nombre.split(" ").slice(0,2).join(" "),
        <Badge color={p.dias<30?"amber":"red"}>{p.dias<30?"Temprana":"Intensiva"}</Badge>,
        <Badge color={p.dias<30?"amber":"red"}>{p.dias}d</Badge>,
        <span style={{fontFamily:"monospace",color:C.r600,fontWeight:600}}>RD$ {fmt(p.mora)}</span>,
        "28/03/2026","05/04/2026",
        <div style={{display:"flex",gap:4}}>
          <Btn sz="sm">📞 Llamada</Btn>
          <Btn sz="sm" v="secondary">📋 Promesa</Btn>
        </div>
      ])}/>
  </Card>
  <Card>
    <CardTitle>Historial de gestiones</CardTitle>
    <Tbl compact cols={["Fecha","Préstamo","Tipo","Resultado","Promesa","Próx. acción"]} rows={COBROS.map(c=>[
      c.fecha,
      <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{c.prestamo}</span>,
      c.tipo,
      <Badge color="green">Aplicado</Badge>,
      "—","—"
    ])}/>
  </Card>
</div>;

const FinGarantias=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Garantías</h2>
  <Alert type="info">El sistema alerta sobre documentos vencidos, seguros por renovar y garantías con cobertura insuficiente.</Alert>
  <Card>
    <Tbl cols={["ID","Préstamo","Tipo","Descripción","Valor","Cobertura","Tasación","Estado"]}
      rows={GARANTIAS.map(g=>[
        <span style={{fontFamily:"monospace",fontSize:10,color:C.p700}}>{g.id}</span>,
        <span style={{fontFamily:"monospace",fontSize:10}}>{g.prestamo}</span>,
        <Badge color={g.tipo==="Inmueble"?"blue":g.tipo==="Vehículo"?"green":"gray"}>{g.tipo}</Badge>,
        g.desc,
        <span style={{fontFamily:"monospace",fontWeight:600}}>RD$ {fmt(g.valor)}</span>,
        <Badge color={parseInt(g.cobertura)>150?"green":"amber"}>{g.cobertura}</Badge>,
        g.tasacion,
        <Badge color={g.estado==="activa"?"green":"red"}>{g.estado}</Badge>,
      ])}/>
  </Card>
</div>;

const FinContabilidad=()=><div>
  <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
    <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Contabilidad financiera</h2><p style={{fontSize:11,color:C.text3}}>Doble partida · Asientos automáticos · No se permiten eliminaciones</p></div>
    <div style={{display:"flex",gap:8}}><Btn v="secondary" sz="sm">📊 Excel</Btn><Btn v="secondary" sz="sm">📄 PDF</Btn></div>
  </div>
  <Alert type="info">Los asientos contabilizados son inmutables. Toda corrección requiere asiento de reversión documentado y autorizado.</Alert>
  <Card>
    <CardTitle>Asientos automáticos generados</CardTitle>
    {[{num:"ASN-FIN-0012",fecha:"01/04/2026",origen:"PRE-2026-0012",desc:"Desembolso préstamo empresarial",lineas:[{c:"1.1.2.01 Cartera de préstamos",d:500000,h:0},{c:"1.1.1.01 Banco BHD",d:0,h:500000}]},{num:"ASN-FIN-0011",fecha:"28/03/2026",origen:"FAC-001",desc:"Anticipo factoring — Carlos Empresas",lineas:[{c:"1.1.3.01 Cartera factoring",d:288000,h:0},{c:"2.1.1.01 Fondo de reserva",d:0,h:32000},{c:"1.1.1.01 Banco BHD",d:0,h:256000}]}].map(a=><Card key={a.num} style={{background:C.gray50}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
        <div><span style={{fontFamily:"monospace",fontWeight:700,color:C.p700}}>{a.num}</span><span style={{marginLeft:10,fontSize:11,color:C.text3}}>{a.fecha} · {a.origen} · {a.desc}</span></div>
        <Badge color="green">Contabilizado</Badge>
      </div>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
        <thead><tr>{["Cuenta","Debe RD$","Haber RD$"].map(h=><th key={h} style={{textAlign:h==="Cuenta"?"left":"right",padding:"5px 8px",borderBottom:`1px solid ${C.border}`,fontSize:10,color:C.text3,fontWeight:500}}>{h}</th>)}</tr></thead>
        <tbody>
          {a.lineas.map((l,i)=><tr key={i}><td style={{padding:"6px 8px",borderBottom:`1px solid ${C.border}`,fontFamily:"monospace",fontSize:10,color:C.p700}}>{l.c}</td><td style={{padding:"6px 8px",borderBottom:`1px solid ${C.border}`,fontFamily:"monospace",textAlign:"right",color:C.g600,fontWeight:l.d>0?600:400}}>{l.d>0?`RD$ ${fmt(l.d)}`:"—"}</td><td style={{padding:"6px 8px",borderBottom:`1px solid ${C.border}`,fontFamily:"monospace",textAlign:"right",color:C.r600,fontWeight:l.h>0?600:400}}>{l.h>0?`RD$ ${fmt(l.h)}`:"—"}</td></tr>)}
          <tr style={{background:C.gray100,fontWeight:700}}><td style={{padding:"6px 8px",borderTop:`1.5px solid ${C.border}`}}>TOTALES</td><td style={{padding:"6px 8px",fontFamily:"monospace",textAlign:"right",borderTop:`1.5px solid ${C.border}`,color:C.g600}}>{`RD$ ${fmt(a.lineas.reduce((s,l)=>s+l.d,0))}`}</td><td style={{padding:"6px 8px",fontFamily:"monospace",textAlign:"right",borderTop:`1.5px solid ${C.border}`,color:C.r600}}>{`RD$ ${fmt(a.lineas.reduce((s,l)=>s+l.h,0))}`}</td></tr>
        </tbody>
      </table>
    </Card>)}
  </Card>
</div>;

const FinTesoreria=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Tesorería</h2>
  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:14}}>
    <Stat label="Liquidez disponible" value="RD$ 4,820,000" color={C.g600}/>
    <Stat label="Desembolsos programados" value="RD$ 250,000" color={C.a600}/>
    <Stat label="Cobros esperados este mes" value="RD$ 134,500" color={C.b600}/>
  </div>
  <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:14}}>
    <Card>
      <CardTitle>Flujo proyectado — Próximos 30 días</CardTitle>
      {[["01/04","Cobro cuota PRE-0012","RD$ 24,500",C.g600],["05/04","Cobro cuota PRE-0007","RD$ 9,200",C.a600],["10/04","Cobro cuota PRE-0009","RD$ 7,800",C.g600],["15/04","Desembolso SOL-0017","RD$ 85,000",C.r600],["20/04","Cobro factura FAC-001","RD$ 288,000",C.g600]].map(([fecha,desc,monto,col])=><div key={fecha} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
        <div><span style={{fontFamily:"monospace",color:C.text3,marginRight:10}}>{fecha}</span>{desc}</div>
        <span style={{fontFamily:"monospace",fontWeight:600,color:col}}>{monto}</span>
      </div>)}
    </Card>
    <Card>
      <CardTitle>Saldos bancarios</CardTitle>
      {[["BHD León","RD$ 3,200,000"],["Banreservas","RD$ 1,100,000"],["Popular","RD$ 520,000"]].map(([banco,saldo])=><div key={banco} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
        <span style={{color:C.text3}}>{banco}</span><span style={{fontFamily:"monospace",fontWeight:600}}>{saldo}</span>
      </div>)}
    </Card>
  </div>
</div>;

const FinReportes=()=><div>
  <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
    <div><h2 style={{fontSize:17,fontWeight:700,color:C.text}}>Reportes gerenciales</h2></div>
    <div style={{display:"flex",gap:8}}><Btn v="secondary" sz="sm">📊 Excel</Btn><Btn v="secondary" sz="sm">📄 PDF</Btn><Btn v="secondary" sz="sm">📋 CSV</Btn></div>
  </div>
  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
    <Stat label="Cartera total" value="RD$ 1,467,900" color={C.p700}/>
    <Stat label="Mora >30 (PAR30)" value="RD$ 680,000" color={C.r600}/>
    <Stat label="Factoring activo" value="RD$ 288,000" color={C.b600}/>
    <Stat label="Cobros del mes" value="RD$ 134,500" color={C.g600}/>
  </div>
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
    <Card>
      <CardTitle>Cartera por producto</CardTitle>
      {[["Empresarial","RD$ 1,167,500",79,C.p700],["Consumo","RD$ 72,400",5,C.b600],["Garantía vehicular","RD$ 228,000",16,C.g600]].map(([p,v,pct,col])=><div key={p} style={{marginBottom:10}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:4}}><span style={{color:C.text3}}>{p}</span><span style={{fontFamily:"monospace",fontWeight:600,color:col}}>{v}</span></div>
        <Progress value={pct} max={100} color={col}/>
        <div style={{fontSize:9,color:C.text3,marginTop:2}}>{pct}% de la cartera</div>
      </div>)}
    </Card>
    <Card>
      <CardTitle>Indicadores de riesgo</CardTitle>
      {[["PAR >30 días","46%",C.r600],["PAR >60 días","46%",C.r600],["NPL estimado","46%",C.r600],["Cobertura mora","132%",C.g600],["Concentración top 1","54%",C.a600],["Concentración top 3","100%",C.r600]].map(([k,v,col])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
        <span style={{color:C.text3}}>{k}</span><span style={{fontFamily:"monospace",fontWeight:600,color:col}}>{v}</span>
      </div>)}
    </Card>
  </div>
</div>;

const FinAuditoria=()=><div>
  <h2 style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:16}}>Auditoría y trazabilidad</h2>
  <Alert type="info">Audit trail inalterable. Registra: usuario, fecha, hora, IP, acción, módulo, dato anterior y dato nuevo. Acceso solo lectura para Auditoría.</Alert>
  <Card>
    <Tbl cols={["Fecha/Hora","Usuario","Rol","Módulo","Acción","Dato anterior","Dato nuevo","IP"]}
      rows={[
        ["01/04/2026 09:42","M. Analista","Analista Crédito","Solicitudes","Solicitud enviada a comité","estado: en_analisis","estado: comite","192.168.1.12"],
        ["31/03/2026 16:00","Admin","Administrador","Configuración","Modificación de tasa mora","mora_pct: 2.5%","mora_pct: 3.0%","192.168.1.5"],
        ["31/03/2026 14:30","C. Oficial","Cumplimiento","PLAFT","Alerta escalada","estado: nueva","estado: analisis","192.168.1.8"],
        ["30/03/2026 11:00","Caja","Operaciones","Desembolsos","Desembolso ejecutado","monto: 0","monto: 500,000","192.168.1.15"],
        ["28/03/2026 10:00","C. Oficial","Cumplimiento","Clientes","KYC aprobado","estado: analisis","estado: aprobado","192.168.1.8"],
      ]}/>
  </Card>
</div>;

// ═══════════════════════════════════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [mod, setMod] = useState("fx_dashboard");
  const [ops, setOps] = useState(OPS_FX);
  const [alertasFxN, setAlertasFxN] = useState(1);
  const usuario = {nombre:"Carlos Operador", rol:"Cajero/Operador"};

  const renderMod = () => {
    switch(mod) {
      // FX
      case "fx_dashboard":    return <FxDashboard ops={ops} alertasFx={alertasFxN}/>;
      case "fx_operacion":    return <FxOperacion clientes={CLIENTES_FX} ops={ops} setOps={setOps}/>;
      case "fx_clientes":     return <FxClientes/>;
      case "fx_tasas":        return <FxTasas/>;
      case "fx_caja":         return <FxCaja/>;
      case "fx_cumplimiento": return <FxCumplimiento alertasFx={alertasFxN} setAlertasFx={setAlertasFxN}/>;
      case "fx_contabilidad": return <FxContabilidad ops={ops}/>;
      case "fx_reportes":     return <FxReportes ops={ops}/>;
      case "fx_bitacora":     return <FxBitacora/>;
      // FIN
      case "fin_dashboard":   return <FinDashboard/>;
      case "fin_clientes":    return <FinClientes/>;
      case "fin_plaft":       return <FinPlaft/>;
      case "fin_solicitudes": return <FinSolicitudes/>;
      case "fin_analisis":    return <FinAnalisis/>;
      case "fin_comite":      return <FinComite/>;
      case "fin_prestamos":   return <FinPrestamos/>;
      case "fin_factoring":   return <FinFactoring/>;
      case "fin_lineas":      return <FinLineas/>;
      case "fin_contratos":   return <FinContratos/>;
      case "fin_desembolsos": return <FinDesembolsos/>;
      case "fin_cartera":     return <FinCartera/>;
      case "fin_cobranza":    return <FinCobranza/>;
      case "fin_garantias":   return <FinGarantias/>;
      case "fin_contabilidad":return <FinContabilidad/>;
      case "fin_tesoreria":   return <FinTesoreria/>;
      case "fin_reportes":    return <FinReportes/>;
      case "fin_auditoria":   return <FinAuditoria/>;
      default: return null;
    }
  };

  const alertasFinN = ALERTAS_PLAFT.filter(a=>a.estado==="nueva"||a.estado==="analisis").length;

  return <div style={{display:"flex",minHeight:"100vh",background:C.gray50,fontFamily:"'Inter','Segoe UI',sans-serif"}}>
    {/* SIDEBAR */}
    <div style={{width:220,flexShrink:0,background:C.p900,display:"flex",flexDirection:"column",position:"fixed",top:0,left:0,bottom:0,zIndex:100,overflowY:"auto"}}>
      {/* Logo */}
      <div style={{padding:"18px 16px 14px",borderBottom:"1px solid rgba(255,255,255,.1)"}}>
        <div style={{fontSize:21,fontWeight:800,color:"#fff",letterSpacing:2}}>ANTAA</div>
        <div style={{fontSize:8,color:"rgba(255,255,255,.4)",letterSpacing:".1em",marginTop:1}}>RNC 1-33-06856-7</div>
        <div style={{fontSize:9,color:C.p300,marginTop:6,fontWeight:500}}>Currency Exchange · Financial Platform</div>
      </div>
      {/* Nav */}
      <div style={{flex:1,padding:"8px 8px"}}>
        {NAV.map(sec=><div key={sec.section}>
          <div style={{fontSize:8,color:"rgba(255,255,255,.3)",letterSpacing:".12em",fontWeight:700,padding:"14px 10px 4px",textTransform:"uppercase"}}>{sec.section}</div>
          {sec.items.map(item=>{
            const active=mod===item.id;
            const badge = item.id==="fin_plaft"?alertasFinN:item.id==="fx_cumplimiento"?alertasFxN:0;
            return <div key={item.id} onClick={()=>setMod(item.id)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"7px 10px",borderRadius:7,marginBottom:1,cursor:"pointer",background:active?"rgba(255,255,255,.14)":"transparent",color:active?"#fff":"rgba(255,255,255,.58)",fontWeight:active?600:400,fontSize:11.5,transition:"all .12s"}}>
              <span style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:13}}>{item.icon}</span>{item.label}</span>
              {badge>0&&<span style={{background:C.r600,color:"#fff",fontSize:9,fontWeight:700,padding:"1px 6px",borderRadius:10,flexShrink:0}}>{badge}</span>}
            </div>;
          })}
        </div>)}
      </div>
      {/* User */}
      <div style={{padding:"12px 14px",borderTop:"1px solid rgba(255,255,255,.1)"}}>
        <div style={{fontSize:11,color:"rgba(255,255,255,.85)",fontWeight:600}}>{usuario.nombre}</div>
        <div style={{fontSize:10,color:C.p300,marginTop:2}}>● {usuario.rol}</div>
        <div style={{fontSize:9,color:"rgba(255,255,255,.3)",marginTop:2}}>Sesión activa · MFA habilitado</div>
      </div>
    </div>

    {/* MAIN */}
    <div style={{marginLeft:220,flex:1,display:"flex",flexDirection:"column",minHeight:"100vh"}}>
      {/* Topbar */}
      <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"0 24px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:50,boxShadow:"0 1px 0 rgba(0,0,0,.06)"}}>
        <div style={{fontSize:11,color:C.text3}}>ANTAA Platform · {now()} · <span style={{color:C.g600,fontWeight:600}}>●</span> Sistema operativo</div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {alertasFinN>0&&<span style={{background:C.r100,color:C.r700,fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:12,border:`1px solid ${C.r200}`}}>⚠ {alertasFinN} alerta{alertasFinN>1?"s":""} PLAFT</span>}
          <span style={{fontSize:11,color:C.text2,fontWeight:500}}>{usuario.nombre}</span>
          <Btn v="ghost" sz="sm">Salir</Btn>
        </div>
      </div>
      {/* Content */}
      <div style={{flex:1,padding:24,maxWidth:1240,width:"100%"}}>
        {renderMod()}
      </div>
    </div>
  </div>;
}
