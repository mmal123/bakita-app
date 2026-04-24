import React, { useState, useEffect, useCallback } from "react";
import {
  Package, ShoppingCart, Settings, Home, Plus, Edit2, Trash2, X, Check,
  AlertTriangle, TrendingUp, DollarSign, BarChart2, ChevronDown, Search,
  Bell, Menu, ChevronLeft, Boxes, FileText, RefreshCw, Save, LogIn,
  Users, Truck, Receipt, PieChart, CreditCard, Wallet,
  Tag, Archive, BarChart, Layers, Building2, Globe, Percent, Zap,
  ShieldCheck, Database, ScanLine, Calculator, Printer, CheckCircle2,
  XCircle, MinusCircle, PlusCircle, ArrowUpRight, ArrowDownRight,
  TrendingDown, Clock, Star, Filter, Download, Upload, Eye, EyeOff,
  MoreVertical, Hash, BookOpen, UserCheck, AlertCircle, Banknote,
  PackageCheck, PackageX, Activity, Play, GitBranch, MessageSquare,
  Workflow, Link2, Calendar, Scale, Palette
} from "lucide-react";

// ── 10 THEMES ─────────────────────────────────────────────
const THEMES = [
  { id:"navy",    name:"Classic Navy",     emoji:"🌊",
    navy:"#0f1729", navyL:"#162039", navyM:"#1e2d4a", navyB:"#243354",
    accent:"#3b82f6", accentL:"#60a5fa", accentGlow:"rgba(59,130,246,0.15)",
    emerald:"#10b981", rose:"#f43f5e", amber:"#f59e0b", purple:"#8b5cf6", cyan:"#06b6d4",
    textP:"#f0f4ff", textS:"#8899bb", textM:"#4a5a7a", card:"#162039", surface:"#1a2740" },

  { id:"gold",    name:"Luxury Gold",      emoji:"✨",
    navy:"#1a1408", navyL:"#231c0d", navyM:"#2e2411", navyB:"#3d3018",
    accent:"#d97706", accentL:"#fbbf24", accentGlow:"rgba(217,119,6,0.15)",
    emerald:"#34d399", rose:"#f87171", amber:"#fcd34d", purple:"#c084fc", cyan:"#67e8f9",
    textP:"#fef9ec", textS:"#b39b60", textM:"#6b5a30", card:"#231c0d", surface:"#2a2210" },

  { id:"forest",  name:"Forest Green",     emoji:"🌿",
    navy:"#0a1a0f", navyL:"#0f2315", navyM:"#162e1c", navyB:"#1e3d26",
    accent:"#16a34a", accentL:"#4ade80", accentGlow:"rgba(22,163,74,0.15)",
    emerald:"#22c55e", rose:"#f87171", amber:"#fbbf24", purple:"#a78bfa", cyan:"#34d399",
    textP:"#f0fff4", textS:"#86a892", textM:"#4a6b52", card:"#0f2315", surface:"#132819" },

  { id:"cyber",   name:"Cyberpunk Neon",   emoji:"⚡",
    navy:"#050811", navyL:"#080d1a", navyM:"#0c1224", navyB:"#111a30",
    accent:"#00e676", accentL:"#69ff99", accentGlow:"rgba(0,230,118,0.15)",
    emerald:"#00e676", rose:"#ff1744", amber:"#ffea00", purple:"#d500f9", cyan:"#00b0ff",
    textP:"#e0ffe8", textS:"#44cc88", textM:"#226644", card:"#080d1a", surface:"#0a1020" },

  { id:"light",   name:"Minimalist Light", emoji:"☀️",
    navy:"#f1f5f9", navyL:"#ffffff", navyM:"#e2e8f0", navyB:"#cbd5e1",
    accent:"#3b82f6", accentL:"#2563eb", accentGlow:"rgba(59,130,246,0.12)",
    emerald:"#059669", rose:"#e11d48", amber:"#d97706", purple:"#7c3aed", cyan:"#0284c7",
    textP:"#0f172a", textS:"#475569", textM:"#94a3b8", card:"#ffffff", surface:"#f8fafc" },

  { id:"wood",    name:"Wood & Craft",     emoji:"🪵",
    navy:"#1c1208", navyL:"#26180a", navyM:"#31200e", navyB:"#412c14",
    accent:"#b45309", accentL:"#d97706", accentGlow:"rgba(180,83,9,0.15)",
    emerald:"#65a30d", rose:"#dc2626", amber:"#f59e0b", purple:"#a855f7", cyan:"#0891b2",
    textP:"#fef3c7", textS:"#a87f50", textM:"#6b4e26", card:"#26180a", surface:"#2d1d0c" },

  { id:"rose",    name:"Rose Modern",      emoji:"🌹",
    navy:"#1a0812", navyL:"#240d1a", navyM:"#2e1224", navyB:"#3d1830",
    accent:"#e11d48", accentL:"#fb7185", accentGlow:"rgba(225,29,72,0.15)",
    emerald:"#10b981", rose:"#f43f5e", amber:"#f59e0b", purple:"#c084fc", cyan:"#06b6d4",
    textP:"#fff0f4", textS:"#bb8899", textM:"#6b4555", card:"#240d1a", surface:"#2a1020" },

  { id:"purple",  name:"Deep Purple",      emoji:"🔮",
    navy:"#0d0a1a", navyL:"#130f26", navyM:"#1a1530", navyB:"#241d3d",
    accent:"#7c3aed", accentL:"#a78bfa", accentGlow:"rgba(124,58,237,0.15)",
    emerald:"#10b981", rose:"#f43f5e", amber:"#f59e0b", purple:"#8b5cf6", cyan:"#06b6d4",
    textP:"#f0ecff", textS:"#9988cc", textM:"#5a4a80", card:"#130f26", surface:"#16112c" },

  { id:"ocean",   name:"Ocean Blue",       emoji:"🐋",
    navy:"#071928", navyL:"#0a2234", navyM:"#0e2d42", navyB:"#143d58",
    accent:"#0ea5e9", accentL:"#38bdf8", accentGlow:"rgba(14,165,233,0.15)",
    emerald:"#10b981", rose:"#f43f5e", amber:"#f59e0b", purple:"#8b5cf6", cyan:"#22d3ee",
    textP:"#e8f4ff", textS:"#6896b8", textM:"#3a5a78", card:"#0a2234", surface:"#0c2840" },

  { id:"carbon",  name:"Carbon Fiber",     emoji:"⬛",
    navy:"#0a0a0a", navyL:"#141414", navyM:"#1e1e1e", navyB:"#2a2a2a",
    accent:"#6366f1", accentL:"#818cf8", accentGlow:"rgba(99,102,241,0.15)",
    emerald:"#22c55e", rose:"#ef4444", amber:"#eab308", purple:"#a855f7", cyan:"#06b6d4",
    textP:"#f8f8f8", textS:"#777777", textM:"#444444", card:"#141414", surface:"#181818" },
];

// ── active colour palette (mutable — theme engine writes to it) ──
let C = { ...THEMES[0] };

function applyTheme(theme) {
  Object.assign(C, theme);
}

// load saved theme immediately (before first render)
const _savedThemeId = localStorage.getItem("paqueta_theme") || "navy";
const _savedTheme   = THEMES.find(t => t.id === _savedThemeId) || THEMES[0];
applyTheme(_savedTheme);

// ── seed data ─────────────────────────────────────────────
const INITIAL_PRODUCTS = [
  { id:1,  name:"معالق خشب",         category:"أدوات مائدة", stock:500, purchasePrice:1.5,  sellingPrice:3.0,  unit:"علبة",  barcode:"5001001", dateAdded:new Date(Date.now()-86400000*30).toISOString(), subUnits:[] },
  { id:2,  name:"شوك بلاستيك",        category:"أدوات مائدة", stock:300, purchasePrice:2.0,  sellingPrice:4.0,  unit:"علبة",  barcode:"5001002", dateAdded:new Date(Date.now()-86400000*28).toISOString(), subUnits:[] },
  { id:3,  name:"سكاكين بلاستيك",     category:"أدوات مائدة", stock:250, purchasePrice:2.0,  sellingPrice:4.0,  unit:"علبة",  barcode:"5001003", dateAdded:new Date(Date.now()-86400000*25).toISOString(), subUnits:[] },
  { id:4,  name:"مناديل سحب",         category:"مناديل",      stock:120, purchasePrice:5.0,  sellingPrice:9.0,  unit:"كرتون",barcode:"5001004", dateAdded:new Date(Date.now()-86400000*22).toISOString(), subUnits:[] },
  { id:5,  name:"مناديل مطبخ",        category:"مناديل",      stock:80,  purchasePrice:6.0,  sellingPrice:11.0, unit:"كرتون",barcode:"5001005", dateAdded:new Date(Date.now()-86400000*20).toISOString(), subUnits:[] },
  { id:6,  name:"أكياس مطبوعة كبير",  category:"أكياس",       stock:15,  purchasePrice:12.0, sellingPrice:22.0, unit:"كيلو", barcode:"5001006", dateAdded:new Date(Date.now()-86400000*18).toISOString(), subUnits:[{label:"نص كيلو",ratio:0.5,price:12},{label:"ربع كيلو",ratio:0.25,price:7}] },
  { id:7,  name:"أكياس مطبوعة صغير",  category:"أكياس",       stock:8,   purchasePrice:10.0, sellingPrice:18.0, unit:"كيلو", barcode:"5001007", dateAdded:new Date(Date.now()-86400000*15).toISOString(), subUnits:[{label:"نص كيلو",ratio:0.5,price:10},{label:"ربع كيلو",ratio:0.25,price:6}] },
  { id:8,  name:"أكياس ورق بني",      category:"أكياس",       stock:200, purchasePrice:3.0,  sellingPrice:6.0,  unit:"حزمة", barcode:"5001008", dateAdded:new Date(Date.now()-86400000*12).toISOString(), subUnits:[] },
  { id:9,  name:"ورق سندويش مطبوع",   category:"تغليف",       stock:50,  purchasePrice:8.0,  sellingPrice:15.0, unit:"ريم",  barcode:"5001009", dateAdded:new Date(Date.now()-86400000*10).toISOString(), subUnits:[] },
  { id:10, name:"علب وجبات بلاستيك",  category:"علب",         stock:25,  purchasePrice:14.0, sellingPrice:25.0, unit:"كرتون",barcode:"5001010", dateAdded:new Date(Date.now()-86400000*8).toISOString(),  subUnits:[] },
  { id:11, name:"علب وجبات كرتون",    category:"علب",         stock:40,  purchasePrice:16.0, sellingPrice:28.0, unit:"كرتون",barcode:"5001011", dateAdded:new Date(Date.now()-86400000*6).toISOString(),  subUnits:[] },
  { id:12, name:"أكواب بلاستيك شفاف",category:"أكواب",       stock:18,  purchasePrice:9.0,  sellingPrice:16.0, unit:"كرتون",barcode:"5001012", dateAdded:new Date(Date.now()-86400000*4).toISOString(),  subUnits:[] },
  { id:13, name:"أكواب ورق",          category:"أكواب",       stock:60,  purchasePrice:11.0, sellingPrice:19.0, unit:"كرتون",barcode:"5001013", dateAdded:new Date(Date.now()-86400000*2).toISOString(),  subUnits:[] },
  { id:14, name:"أطباق فوم",          category:"أطباق",       stock:10,  purchasePrice:7.0,  sellingPrice:13.0, unit:"كرتون",barcode:"5001014", dateAdded:new Date(Date.now()-86400000*1).toISOString(),  subUnits:[] },
];
const INITIAL_VENDORS = [
  { id:1, name:"شركة التغليف الحديثة",   phone:"0501234567", city:"الرياض",  balance:0   },
  { id:2, name:"مصنع البلاستيك المتحد",  phone:"0509876543", city:"جدة",     balance:500 },
  { id:3, name:"موردو الورق العربي",      phone:"0556677889", city:"الدمام",  balance:0   },
];
const INITIAL_CUSTOMERS = [
  { id:1, name:"مطعم الوفاء",          phone:"0551234567", city:"الرياض", debt:350  },
  { id:2, name:"كافيه النخبة",         phone:"0557654321", city:"الرياض", debt:0    },
  { id:3, name:"سلسلة مطاعم الشرق",   phone:"0501112233", city:"جدة",    debt:1200 },
];
const INITIAL_EXPENSES = [
  { id:1, title:"إيجار المستودع",    amount:2500, category:"إيجار",  date:new Date(Date.now()-86400000*5).toISOString() },
  { id:2, title:"رواتب الموظفين",    amount:8000, category:"رواتب",  date:new Date(Date.now()-86400000*2).toISOString() },
];
const INITIAL_SETTINGS = { companyName:"باكيتا", currency:"ر.س", vatPercent:15, lowStockThreshold:20, companyAddress:"الرياض، المملكة العربية السعودية", companyPhone:"0501234567" };

const CATEGORIES   = ["أدوات مائدة","مناديل","أكياس","تغليف","علب","أكواب","أطباق","أخرى"];
const EXPENSE_CATS = ["إيجار","رواتب","مرافق","نقل","صيانة","تسويق","أخرى"];

const uid      = () => `${Date.now()}-${Math.floor(Math.random()*9999)}`;
const fmt      = (n, cur="ر.س") => `${Number(n).toFixed(2)} ${cur}`;
const fmtDate  = (iso) => new Date(iso).toLocaleDateString("ar-SA",{day:"2-digit",month:"short",year:"numeric"});
const fmtTime  = (iso) => new Date(iso).toLocaleTimeString("ar-SA",{hour:"2-digit",minute:"2-digit"});
const toLocalDateStr = (iso) => { const d=new Date(iso); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };

const NAV_SECTIONS = [
  { id:"inventory",  label:"المخزن",     icon:Archive,      color:C.cyan,
    items:[{id:"inventory-stock",label:"المخزون الحالي",icon:Boxes},{id:"inventory-categories",label:"الفئات",icon:Tag},{id:"inventory-alerts",label:"تنبيهات النقص",icon:AlertTriangle}] },
  { id:"purchases",  label:"الوارد",     icon:Truck,        color:C.amber,
    items:[{id:"purchases-vendors",label:"الموردون",icon:Users},{id:"purchases-inbound",label:"تسجيل وارد",icon:LogIn}] },
  { id:"sales",      label:"المبيعات",   icon:ShoppingCart, color:C.emerald,
    items:[{id:"sales-pos",label:"نقطة البيع POS",icon:Receipt},{id:"sales-invoices",label:"الفواتير",icon:FileText},{id:"sales-reports",label:"تقارير الأرباح",icon:BarChart}] },
  { id:"accounting", label:"الحسابات",  icon:BookOpen,     color:C.rose,
    items:[{id:"accounting-expenses",label:"المصروفات",icon:Wallet},{id:"accounting-debts",label:"ديون العملاء",icon:CreditCard},{id:"accounting-statements",label:"الكشوف المالية",icon:PieChart}] },
  { id:"automation", label:"الأتمتة",   icon:Zap,          color:C.purple,
    items:[{id:"automation-flow",label:"منشئ التدفق",icon:Workflow}] },
  { id:"general",    label:"الإعدادات", icon:Settings,     color:C.textS,
    items:[{id:"settings-company",label:"معلومات الشركة",icon:Building2},{id:"settings-currency",label:"العملة والضرائب",icon:Globe}] },
];

// ── global styles (re-renders with theme) ─────────────────
function GlobalStyles({ _themeKey }) {
  const isLight = C.textP === "#0f172a";
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
      html,body{height:100%;direction:rtl;overflow:hidden;}
      body{font-family:'IBM Plex Sans Arabic',sans-serif;background:${C.navy};color:${C.textP};}
      #root{height:100%;display:flex;flex-direction:column;}
      ::-webkit-scrollbar{width:4px;height:4px;}
      ::-webkit-scrollbar-track{background:${C.navyL};}
      ::-webkit-scrollbar-thumb{background:${C.navyB};border-radius:2px;}
      ::-webkit-scrollbar-thumb:hover{background:${C.accent};}
      input,textarea,select{font-family:'IBM Plex Sans Arabic',sans-serif;direction:rtl;}
      .fade-in{animation:fadeIn .22s ease forwards;}
      @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
      .nav-item{transition:all .15s cubic-bezier(.4,0,.2,1);cursor:pointer;}
      .nav-item:hover{transform:translateX(-2px);}
      .chip{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600;}
      .chip-blue  {background:rgba(59,130,246,.15);color:${C.accentL};}
      .chip-green {background:rgba(16,185,129,.15);color:#34d399;}
      .chip-red   {background:rgba(244,63,94,.15);color:#fb7185;}
      .chip-amber {background:rgba(245,158,11,.15);color:#fbbf24;}
      .chip-gray  {background:${isLight ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.07)"};color:${C.textS};}
      .chip-purple{background:rgba(139,92,246,.15);color:#a78bfa;}
      .chip-cyan  {background:rgba(6,182,212,.15);color:#22d3ee;}
      .input-dark{background:${isLight ? "#f8fafc" : C.navy};border:1px solid ${C.navyB};color:${C.textP};border-radius:9px;padding:9px 13px;font-size:13px;width:100%;outline:none;transition:border-color .15s;font-family:'IBM Plex Sans Arabic',sans-serif;}
      .input-dark:focus{border-color:${C.accent};box-shadow:0 0 0 3px ${C.accentGlow};}
      .input-dark::placeholder{color:${C.textM};}
      .select-dark{background:${isLight ? "#f8fafc" : C.navy};border:1px solid ${C.navyB};color:${C.textP};border-radius:9px;padding:9px 13px;font-size:13px;width:100%;outline:none;transition:border-color .15s;font-family:'IBM Plex Sans Arabic',sans-serif;-webkit-appearance:none;cursor:pointer;}
      .select-dark:focus{border-color:${C.accent};}
      .select-dark option{background:${C.navyL};}
      .btn-p{background:linear-gradient(135deg,${C.accent},${C.purple || "#4f46e5"});color:white;border:none;border-radius:9px;padding:9px 18px;font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all .18s;font-family:'IBM Plex Sans Arabic',sans-serif;}
      .btn-p:hover{filter:brightness(1.12);transform:translateY(-1px);}
      .btn-em{background:linear-gradient(135deg,${C.emerald},#059669);color:white;border:none;border-radius:9px;padding:9px 18px;font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all .18s;font-family:'IBM Plex Sans Arabic',sans-serif;}
      .btn-em:hover{filter:brightness(1.1);transform:translateY(-1px);}
      .btn-g{background:${C.navyM};color:${C.textS};border:1px solid ${C.navyB};border-radius:9px;padding:9px 16px;font-size:13px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all .18s;font-family:'IBM Plex Sans Arabic',sans-serif;}
      .btn-g:hover{background:${C.navyB};color:${C.textP};}
      .btn-d{background:rgba(244,63,94,.1);color:${C.rose};border:1px solid rgba(244,63,94,.22);border-radius:9px;padding:9px 16px;font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all .18s;font-family:'IBM Plex Sans Arabic',sans-serif;}
      .btn-d:hover{background:rgba(244,63,94,.2);}
      .trow{transition:background .1s;}
      .trow:hover{background:${isLight ? "rgba(0,0,0,.03)" : "rgba(255,255,255,.025)"};}
      .modal-overlay{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.72);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;}
      .modal-box{background:${C.navyL};border:1px solid ${C.navyB};border-radius:18px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 32px 80px rgba(0,0,0,.5);}
      .modal-hdr{padding:18px 22px 14px;border-bottom:1px solid ${C.navyB};display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;background:${C.navyL};z-index:1;border-radius:18px 18px 0 0;}
      .stat-card{background:${C.card};border:1px solid ${C.navyB};border-radius:14px;padding:18px;position:relative;overflow:hidden;}
      .stat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;border-radius:14px 14px 0 0;}
      .stat-card.blue::before  {background:linear-gradient(90deg,${C.accent},${C.purple});}
      .stat-card.emerald::before{background:linear-gradient(90deg,${C.emerald},${C.cyan});}
      .stat-card.amber::before {background:linear-gradient(90deg,${C.amber},#f97316);}
      .stat-card.rose::before  {background:linear-gradient(90deg,${C.rose},#e879f9);}
      .pos-product-card{background:${C.navyL};border:1px solid ${C.navyB};border-radius:12px;padding:12px 10px;cursor:pointer;transition:all .18s;text-align:center;}
      .pos-product-card:hover{border-color:${C.accent};background:${C.navyM};transform:translateY(-2px);box-shadow:0 4px 18px ${C.accentGlow};}
      .invoice-tab{padding:7px 14px;font-size:12px;font-weight:600;border-radius:8px 8px 0 0;cursor:pointer;border:1px solid ${C.navyB};border-bottom:none;white-space:nowrap;transition:all .14s;background:${C.navyL};color:${C.textS};}
      .invoice-tab.active{background:${C.card};color:${C.textP};}
      .sub-unit-row{display:grid;grid-template-columns:1fr 80px 90px 32px;gap:8px;align-items:center;padding:8px 10px;background:${isLight ? "#f1f5f9" : C.navy};border:1px solid ${C.navyB};border-radius:8px;margin-bottom:6px;}
      .number-badge{background:linear-gradient(135deg,${C.accent},${C.purple});border-radius:999px;font-size:10px;font-weight:700;min-width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;padding:0 4px;color:white;}
      .prod-compact-card{background:${C.card};border:1px solid ${C.navyB};border-radius:12px;padding:14px;transition:all .15s;cursor:default;}
      .prod-compact-card:hover{border-color:${C.accentL};background:${C.navyM};}
      @media(max-width:767px){
        html,body{overflow:auto;}
        .sidebar-desktop{display:none!important;}
        .desktop-table{display:none!important;}
        .m-cards{display:flex!important;flex-direction:column;gap:10px;padding:12px;}
        .m-card{background:${C.navyM};border:1px solid ${C.navyB};border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:10px;}
        .m-card-row{display:flex;justify-content:space-between;align-items:center;gap:8px;}
        .m-card-hdr{display:flex;align-items:center;gap:10px;border-bottom:1px solid ${C.navyB};padding-bottom:10px;}
        .input-dark,.select-dark{font-size:16px!important;}
        .btn-p,.btn-g,.btn-d,.btn-em{width:100%;justify-content:center;}
        .purchases-split{flex-direction:column!important;height:auto!important;}
        .purchases-form-panel{width:100%!important;max-width:100%!important;height:auto!important;position:static!important;}
        .pos-layout{flex-direction:column!important;height:auto!important;overflow:visible!important;}
        .pos-cart{width:100%!important;border-right:none!important;border-top:1px solid ${C.navyB}!important;}
      }
      @media(min-width:768px){
        .m-cards{display:none!important;}
        .desktop-table{display:table!important;width:100%;border-collapse:collapse;}
      }
    `}</style>
  );
}

// ── hooks ─────────────────────────────────────────────────
function useIsMobile() {
  const [m, setM] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return m;
}

function LS(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch { return fallback; }
}

// ── modal ─────────────────────────────────────────────────
function Modal({ title, onClose, children, wide = false, icon: Icon }) {
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="modal-overlay fade-in" onClick={onClose}>
      <div className="modal-box fade-in" style={{ maxWidth: wide ? 720 : 500 }} onClick={e => e.stopPropagation()}>
        <div className="modal-hdr">
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            {Icon && (
              <div style={{ width: 32, height: 32, borderRadius: 9, background: `${C.accentGlow}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={15} color={C.accentL} />
              </div>
            )}
            <span style={{ fontSize: 15, fontWeight: 700, color: C.textP }}>{title}</span>
          </div>
          <button onClick={onClose} style={{ background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 7, padding: "5px 7px", cursor: "pointer", display: "flex", alignItems: "center" }}>
            <X size={14} color={C.textS} />
          </button>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
}

function ConfirmDialog({ message, onConfirm, onClose, danger = true }) {
  return (
    <Modal title="تأكيد الإجراء" onClose={onClose} icon={AlertTriangle}>
      <p style={{ color: C.textS, fontSize: 13, textAlign: "center", marginBottom: 20 }}>{message}</p>
      <div style={{ display: "flex", gap: 10 }}>
        <button className={danger ? "btn-d" : "btn-em"} style={{ flex: 1, justifyContent: "center" }} onClick={() => { onConfirm(); onClose(); }}>
          {danger ? <><Trash2 size={13} /> تأكيد الحذف</> : <><Check size={13} /> تأكيد</>}
        </button>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>إلغاء</button>
      </div>
    </Modal>
  );
}

// ── product form ──────────────────────────────────────────
function ProductForm({ initial, onSave, onClose }) {
  const blank = { name: "", category: CATEGORIES[0], stock: 0, purchasePrice: 0, sellingPrice: 0, unit: "علبة", barcode: uid().slice(-7), subUnits: [] };
  const [form, setForm] = useState(initial ? { subUnits: [], ...initial } : blank);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const addSU = () => setForm(f => ({ ...f, subUnits: [...f.subUnits, { label: "", ratio: 0.5, price: 0 }] }));
  const rmSU  = (i) => setForm(f => ({ ...f, subUnits: f.subUnits.filter((_, x) => x !== i) }));
  const setSU = (i, k, v) => setForm(f => ({ ...f, subUnits: f.subUnits.map((su, x) => x === i ? { ...su, [k]: v } : su) }));
  const margin = form.sellingPrice > 0 && form.purchasePrice > 0
    ? (((form.sellingPrice - form.purchasePrice) / form.purchasePrice) * 100).toFixed(0) : 0;
  const handle = () => { if (!form.name.trim()) return alert("أدخل اسم المنتج"); onSave(form); onClose(); };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>اسم المنتج *</label>
          <input className="input-dark" value={form.name} onChange={e => set("name", e.target.value)} placeholder="مثال: أكياس مطبوعة" />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الفئة</label>
          <select className="select-dark" value={form.category} onChange={e => set("category", e.target.value)}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الوحدة</label>
          <input className="input-dark" value={form.unit} onChange={e => set("unit", e.target.value)} placeholder="كيلو / علبة / كرتون" />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الكمية</label>
          <input type="number" min="0" step="0.001" className="input-dark" value={form.stock} onChange={e => set("stock", parseFloat(e.target.value) || 0)} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الباركود</label>
          <input className="input-dark" value={form.barcode} onChange={e => set("barcode", e.target.value)} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>سعر الشراء</label>
          <input type="number" min="0" step="0.01" className="input-dark" value={form.purchasePrice} onChange={e => set("purchasePrice", parseFloat(e.target.value) || 0)} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>سعر البيع</label>
          <input type="number" min="0" step="0.01" className="input-dark" value={form.sellingPrice} onChange={e => set("sellingPrice", parseFloat(e.target.value) || 0)} />
        </div>
      </div>

      <div style={{ background: `rgba(6,182,212,.06)`, border: `1px solid rgba(6,182,212,.18)`, borderRadius: 11, padding: 13 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Scale size={13} color={C.cyan} />
            <span style={{ fontSize: 12, fontWeight: 600, color: C.cyan }}>وحدات فرعية (بيع بالكسر)</span>
          </div>
          <button className="btn-g" style={{ padding: "4px 9px", fontSize: 11 }} onClick={addSU}><Plus size={11} /> إضافة</button>
        </div>
        {form.subUnits.length === 0 && (
          <p style={{ fontSize: 11, color: C.textM, textAlign: "center", padding: "6px 0" }}>يُباع بالوحدة الكاملة فقط</p>
        )}
        {form.subUnits.map((su, i) => (
          <div key={i} className="sub-unit-row">
            <input className="input-dark" style={{ padding: "5px 9px", fontSize: 12 }} placeholder="نص كيلو" value={su.label} onChange={e => setSU(i, "label", e.target.value)} />
            <input type="number" min="0.001" max="0.999" step="0.001" className="input-dark" style={{ padding: "5px 7px", fontSize: 12 }} value={su.ratio} onChange={e => setSU(i, "ratio", parseFloat(e.target.value) || 0)} />
            <input type="number" min="0" step="0.01" className="input-dark" style={{ padding: "5px 7px", fontSize: 12 }} value={su.price} onChange={e => setSU(i, "price", parseFloat(e.target.value) || 0)} />
            <button onClick={() => rmSU(i)} style={{ background: `rgba(244,63,94,.1)`, border: "none", borderRadius: 7, width: 28, height: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <X size={12} color={C.rose} />
            </button>
          </div>
        ))}
      </div>

      <div style={{ background: `rgba(59,130,246,.08)`, borderRadius: 9, padding: "10px 13px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, color: C.textS }}>هامش الربح:</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: +margin > 30 ? C.emerald : +margin > 15 ? C.amber : C.rose }}>{margin}%</span>
      </div>
      <div style={{ display: "flex", gap: 9 }}>
        <button className="btn-p" style={{ flex: 1, justifyContent: "center" }} onClick={handle}><Check size={13} /> {initial ? "حفظ التعديلات" : "إضافة منتج"}</button>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>إلغاء</button>
      </div>
    </div>
  );
}

// ── POS terminal ──────────────────────────────────────────
function POSTerminal({ products, settings, onSaleComplete }) {
  const [tabs, setTabs]         = useState([{ id: "tab1", name: "فاتورة 1", items: [], customer: "", discount: 0 }]);
  const [activeTab, setActiveTab] = useState("tab1");
  const [search, setSearch]     = useState("");
  const [selCat, setSelCat]     = useState("الكل");
  const [showReceipt, setShowReceipt] = useState(null);
  const [subUnitModal, setSubUnitModal] = useState(null);

  const cur    = tabs.find(t => t.id === activeTab) || tabs[0];
  const updTab = (id, u) => setTabs(p => p.map(t => t.id === id ? { ...t, ...u } : t));

  const addTab = () => {
    const nid = `tab-${uid()}`;
    setTabs(p => [...p, { id: nid, name: `فاتورة ${p.length + 1}`, items: [], customer: "", discount: 0 }]);
    setActiveTab(nid);
  };
  const closeTab = (id, e) => {
    e.stopPropagation();
    if (tabs.length <= 1) return;
    setTabs(p => p.filter(t => t.id !== id));
    if (activeTab === id) setActiveTab(tabs[0].id === id ? tabs[1].id : tabs[0].id);
  };

  const addItemWithUnit = (product, unitLabel, unitPrice, ratio) => {
    const key = `${product.id}__${unitLabel}`;
    const totalInCart = cur.items.filter(i => i.productId === product.id).reduce((s, i) => s + i.stockDeduct, 0);
    if (parseFloat((totalInCart + ratio).toFixed(6)) > product.stock) return;
    const existing = cur.items.find(i => i.cartKey === key);
    if (existing) {
      const others = cur.items.filter(i => i.productId === product.id && i.cartKey !== key).reduce((s, i) => s + i.stockDeduct, 0);
      if (parseFloat((others + (existing.qty + 1) * ratio).toFixed(6)) > product.stock) return;
      updTab(activeTab, {
        items: cur.items.map(i => i.cartKey === key
          ? { ...i, qty: i.qty + 1, total: (i.qty + 1) * i.price, stockDeduct: parseFloat(((i.qty + 1) * ratio).toFixed(6)) }
          : i)
      });
    } else {
      updTab(activeTab, {
        items: [...cur.items, {
          cartKey: key,
          productId: product.id,
          name: unitLabel === "full" ? product.name : `${product.name} (${unitLabel})`,
          displayUnit: unitLabel === "full" ? product.unit : unitLabel,
          unit: product.unit,
          price: unitPrice,
          purchasePrice: parseFloat((product.purchasePrice * ratio).toFixed(4)),
          qty: 1,
          total: unitPrice,
          stockDeduct: parseFloat(ratio.toFixed(6))
        }]
      });
    }
    setSubUnitModal(null);
  };

  const handleClick = (p) => {
    if (p.stock < 0.001) return;
    if (p.subUnits && p.subUnits.length > 0) setSubUnitModal({ product: p });
    else addItemWithUnit(p, "full", p.sellingPrice, 1);
  };

  const updateQty = (cartKey, delta) => {
    const item = cur.items.find(i => i.cartKey === cartKey);
    if (!item) return;
    const newQty = item.qty + delta;
    if (newQty < 1) { updTab(activeTab, { items: cur.items.filter(i => i.cartKey !== cartKey) }); return; }
    const ratio  = item.stockDeduct / item.qty;
    const prod   = products.find(p => p.id === item.productId);
    const others = cur.items.filter(i => i.productId === item.productId && i.cartKey !== cartKey).reduce((s, i) => s + i.stockDeduct, 0);
    if (prod && parseFloat((others + newQty * ratio).toFixed(6)) > prod.stock) return;
    updTab(activeTab, {
      items: cur.items.map(i => i.cartKey === cartKey
        ? { ...i, qty: newQty, total: newQty * i.price, stockDeduct: parseFloat((newQty * ratio).toFixed(6)) }
        : i)
    });
  };

  const subtotal   = cur.items.reduce((s, i) => s + i.total, 0);
  const discAmt    = (subtotal * (cur.discount || 0)) / 100;
  const afterDisc  = subtotal - discAmt;
  const vatAmt     = (afterDisc * settings.vatPercent) / 100;
  const grandTotal = afterDisc + vatAmt;
  const profit     = cur.items.reduce((s, i) => s + (i.price - i.purchasePrice) * i.qty, 0) - discAmt;

  const checkout = (isDebt = false) => {
    if (cur.items.length === 0) return;
    const inv = {
      id: uid(), date: new Date().toISOString(), customer: cur.customer,
      items: cur.items, subtotal, discountAmt: discAmt, vatAmt, grandTotal, profit,
      isDebt, invoiceNo: `INV-${Date.now().toString().slice(-6)}`
    };
    onSaleComplete(inv);
    setShowReceipt(inv);
    updTab(activeTab, { items: [], customer: "", discount: 0 });
  };

  const cats     = ["الكل", ...CATEGORIES.filter(c => products.some(p => p.category === c))];
  const filtered = products.filter(p => {
    const ms = !search || p.name.includes(search) || p.barcode?.includes(search);
    const mc = selCat === "الكل" || p.category === selCat;
    return ms && mc;
  });

  return (
    <div className="pos-layout" style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "12px 14px 8px", borderBottom: `1px solid ${C.navyB}`, background: C.navyL }}>
          <div style={{ position: "relative", marginBottom: 10 }}>
            <Search size={14} style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", color: C.textM }} />
            <input className="input-dark" style={{ paddingRight: 32, fontSize: 12 }} placeholder="ابحث أو امسح الباركود..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: 5, overflowX: "auto", paddingBottom: 2 }}>
            {cats.map(c => (
              <button key={c} onClick={() => setSelCat(c)} style={{ padding: "4px 11px", borderRadius: 999, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap", cursor: "pointer", border: "none", flexShrink: 0, background: selCat === c ? C.accent : C.navyM, color: selCat === c ? "white" : C.textS }}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(110px,1fr))", gap: 9, alignContent: "start" }}>
          {filtered.map(p => {
            const cartQty = cur.items.filter(i => i.productId === p.id).reduce((s, i) => s + i.stockDeduct, 0);
            const isLow   = p.stock <= settings.lowStockThreshold;
            return (
              <div key={p.id} className="pos-product-card" onClick={() => handleClick(p)} style={{ opacity: p.stock < 0.001 ? 0.4 : 1, position: "relative" }}>
                {cartQty > 0 && <div style={{ position: "absolute", top: 6, left: 6, background: C.accent, borderRadius: 999, fontSize: 9, fontWeight: 700, color: "white", padding: "1px 6px" }}>{cartQty.toFixed(3)}</div>}
                {p.subUnits?.length > 0 && <div style={{ position: "absolute", top: 6, right: 6 }}><Scale size={9} color={C.cyan} /></div>}
                <div style={{ width: 36, height: 36, borderRadius: 9, margin: "0 auto 7px", background: `${C.accentGlow}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Package size={16} color={C.accentL} /></div>
                <div style={{ fontSize: 11, fontWeight: 600, color: C.textP, marginBottom: 3, lineHeight: 1.3 }}>{p.name}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.emerald }}>{p.sellingPrice.toFixed(2)}</div>
                <div style={{ fontSize: 10, color: isLow ? C.amber : C.textM, marginTop: 2 }}>{isLow && "⚠ "}{parseFloat(p.stock).toFixed(3)} {p.unit}</div>
              </div>
            );
          })}
          {filtered.length === 0 && <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "40px 0", color: C.textM, fontSize: 13 }}><Package size={32} style={{ opacity: .2, margin: "0 auto 8px" }} /><div>لا توجد منتجات</div></div>}
        </div>
      </div>

      <div className="pos-cart" style={{ width: 320, background: C.card, borderRight: `1px solid ${C.navyB}`, display: "flex", flexDirection: "column", overflow: "hidden", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-end", padding: "10px 10px 0", borderBottom: `1px solid ${C.navyB}`, gap: 3, overflowX: "auto", flexShrink: 0 }}>
          {tabs.map(t => (
            <div key={t.id} className={`invoice-tab ${t.id === activeTab ? "active" : ""}`} onClick={() => setActiveTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              {t.name}
              {t.items.length > 0 && <span className="number-badge">{t.items.length}</span>}
              {tabs.length > 1 && <X size={11} onClick={e => closeTab(t.id, e)} style={{ opacity: .6, cursor: "pointer" }} />}
            </div>
          ))}
          <button onClick={addTab} style={{ width: 26, height: 26, borderRadius: 7, background: C.navyM, border: `1px solid ${C.navyB}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: C.textS, flexShrink: 0, alignSelf: "center" }}><Plus size={13} /></button>
        </div>

        <div style={{ padding: "10px 12px 6px", flexShrink: 0 }}>
          <div style={{ position: "relative" }}>
            <UserCheck size={13} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: C.textM }} />
            <input className="input-dark" style={{ paddingRight: 30, fontSize: 12 }} placeholder="اسم العميل (اختياري)" value={cur.customer} onChange={e => updTab(activeTab, { customer: e.target.value })} />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "0 12px" }}>
          {cur.items.length === 0
            ? <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 8, color: C.textM, textAlign: "center" }}><ShoppingCart size={32} style={{ opacity: .3 }} /><span style={{ fontSize: 13 }}>انقر على منتج لإضافته</span></div>
            : cur.items.map(item => (
              <div key={item.cartKey} style={{ background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 9, padding: "9px 11px", marginBottom: 7 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.textP }}>{item.name}</span>
                    {item.stockDeduct !== 1 && <span style={{ fontSize: 10, color: C.cyan, marginRight: 5 }}>({item.stockDeduct.toFixed(3)} {item.unit})</span>}
                  </div>
                  <button onClick={() => updTab(activeTab, { items: cur.items.filter(i => i.cartKey !== item.cartKey) })} style={{ background: "none", border: "none", cursor: "pointer", color: C.rose, padding: 1 }}><X size={12} /></button>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button onClick={() => updateQty(item.cartKey, -1)} style={{ background: C.navyB, border: "none", borderRadius: 5, width: 22, height: 22, cursor: "pointer", color: C.textP, display: "flex", alignItems: "center", justifyContent: "center" }}><MinusCircle size={13} /></button>
                    <span style={{ fontSize: 13, fontWeight: 700, color: C.textP, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.cartKey, 1)} style={{ background: C.navyB, border: "none", borderRadius: 5, width: 22, height: 22, cursor: "pointer", color: C.textP, display: "flex", alignItems: "center", justifyContent: "center" }}><PlusCircle size={13} /></button>
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.emerald }}>{item.total.toFixed(2)}</div>
                    <div style={{ fontSize: 10, color: C.textM }}>{item.price.toFixed(2)} × {item.qty}</div>
                  </div>
                </div>
              </div>
            ))
          }
        </div>

        <div style={{ borderTop: `1px solid ${C.navyB}`, padding: "11px 12px 12px", background: C.navy, flexShrink: 0 }}>
          <div style={{ marginBottom: 9 }}>
            <label style={{ fontSize: 11, color: C.textS, display: "block", marginBottom: 3 }}>خصم %</label>
            <input type="number" min="0" max="100" className="input-dark" style={{ fontSize: 12, padding: "6px 11px" }} value={cur.discount || ""} placeholder="0" onChange={e => updTab(activeTab, { discount: Math.min(100, parseFloat(e.target.value) || 0) })} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 11, color: C.textS }}>المجموع:</span><span style={{ fontSize: 12, fontWeight: 600, color: C.textP }}>{subtotal.toFixed(2)} {settings.currency}</span></div>
            {(cur.discount || 0) > 0 && <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 11, color: C.textS }}>خصم {cur.discount}%:</span><span style={{ fontSize: 12, fontWeight: 600, color: C.rose }}>-{discAmt.toFixed(2)}</span></div>}
            <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 11, color: C.textS }}>ضريبة {settings.vatPercent}%:</span><span style={{ fontSize: 12, fontWeight: 600, color: C.amber }}>{vatAmt.toFixed(2)}</span></div>
            <div style={{ height: 1, background: C.navyB, margin: "3px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 14, fontWeight: 700, color: C.textP }}>الإجمالي:</span><span style={{ fontSize: 17, fontWeight: 800, color: C.emerald }}>{grandTotal.toFixed(2)} {settings.currency}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 11, color: C.textS }}>الربح:</span><span style={{ fontSize: 12, fontWeight: 600, color: profit > 0 ? C.emerald : C.rose }}>{profit.toFixed(2)}</span></div>
          </div>
          <div style={{ display: "flex", gap: 7 }}>
            <button className="btn-em" style={{ flex: 2, justifyContent: "center", padding: "11px" }} onClick={() => checkout(false)}><Receipt size={14} /> إتمام البيع</button>
            <button className="btn-d" style={{ flex: 1, justifyContent: "center", padding: "11px" }} onClick={() => checkout(true)}><CreditCard size={13} /> دين</button>
          </div>
        </div>
      </div>

      {subUnitModal && (
        <Modal title={`وحدة البيع — ${subUnitModal.product.name}`} onClose={() => setSubUnitModal(null)} icon={Scale}>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            <button onClick={() => addItemWithUnit(subUnitModal.product, "full", subUnitModal.product.sellingPrice, 1)}
              style={{ background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 11, padding: "12px 14px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "right" }}>
              <div><div style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>{subUnitModal.product.unit} (كاملة)</div><div style={{ fontSize: 11, color: C.textS }}>نسبة = 1.0 — مخزون: {parseFloat(subUnitModal.product.stock).toFixed(3)}</div></div>
              <span style={{ fontSize: 15, fontWeight: 800, color: C.emerald }}>{subUnitModal.product.sellingPrice.toFixed(2)}</span>
            </button>
            {subUnitModal.product.subUnits.map((su, i) => (
              <button key={i} onClick={() => addItemWithUnit(subUnitModal.product, su.label, su.price, parseFloat(su.ratio))}
                style={{ background: C.navyM, border: `1px solid rgba(6,182,212,.3)`, borderRadius: 11, padding: "12px 14px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "right" }}>
                <div><div style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>{su.label}</div><div style={{ fontSize: 11, color: C.textS }}>نسبة = {su.ratio}</div></div>
                <span style={{ fontSize: 15, fontWeight: 800, color: C.cyan }}>{su.price.toFixed(2)}</span>
              </button>
            ))}
          </div>
        </Modal>
      )}
      {showReceipt && <Modal title="فاتورة المبيعات" onClose={() => setShowReceipt(null)} icon={Receipt} wide><ReceiptView invoice={showReceipt} settings={settings} onClose={() => setShowReceipt(null)} /></Modal>}
    </div>
  );
}

function ReceiptView({ invoice, settings, onClose }) {
  return (
    <div>
      <div style={{ background: C.navy, border: `1px solid ${C.navyB}`, borderRadius: 11, padding: 18, marginBottom: 14 }}>
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: C.textP, marginBottom: 3 }}>{settings.companyName}</div>
          <div style={{ fontSize: 11, color: C.textS }}>{settings.companyAddress}</div>
          <div style={{ marginTop: 8, padding: "5px 11px", background: C.accentGlow, borderRadius: 7, display: "inline-block" }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: C.accentL }}>رقم الفاتورة: {invoice.invoiceNo}</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 12 }}><span style={{ color: C.textS }}>التاريخ:</span><span style={{ color: C.textP }}>{fmtDate(invoice.date)} {fmtTime(invoice.date)}</span></div>
        {invoice.customer && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 12 }}><span style={{ color: C.textS }}>العميل:</span><span style={{ color: C.textP, fontWeight: 600 }}>{invoice.customer}</span></div>}
        {invoice.isDebt && <div style={{ background: "rgba(244,63,94,.1)", border: "1px solid rgba(244,63,94,.2)", borderRadius: 7, padding: "5px 11px", marginBottom: 10 }}><span style={{ fontSize: 12, color: C.rose, fontWeight: 600 }}>مسجلة كدين</span></div>}
        <div style={{ borderTop: `1px solid ${C.navyB}`, paddingTop: 11 }}>
          {invoice.items.map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: C.textP }}>{item.name}</div><div style={{ fontSize: 11, color: C.textS }}>{item.qty} × {item.price.toFixed(2)}</div></div>
              <span style={{ fontSize: 13, fontWeight: 700, color: C.emerald }}>{item.total.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${C.navyB}`, paddingTop: 11, marginTop: 7 }}>
          {invoice.discountAmt > 0 && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}><span style={{ fontSize: 12, color: C.textS }}>الخصم:</span><span style={{ fontSize: 12, color: C.rose }}>-{invoice.discountAmt.toFixed(2)}</span></div>}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}><span style={{ fontSize: 12, color: C.textS }}>ضريبة القيمة المضافة:</span><span style={{ fontSize: 12, color: C.textP }}>{invoice.vatAmt.toFixed(2)}</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 7 }}><span style={{ fontSize: 14, fontWeight: 700, color: C.textP }}>الإجمالي:</span><span style={{ fontSize: 17, fontWeight: 800, color: C.emerald }}>{invoice.grandTotal.toFixed(2)} {settings.currency}</span></div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 9 }}>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={() => window.print()}><Printer size={13} /> طباعة</button>
        <button className="btn-p" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}><Check size={13} /> تم</button>
      </div>
    </div>
  );
}

// ── dashboard ─────────────────────────────────────────────
function Dashboard({ products, transactions, settings, vendors, customers, expenses, navigate }) {
  const totalSales  = transactions.filter(t => t.type === "sale" && !t.isDebt).reduce((s, t) => s + t.grandTotal, 0);
  const totalDebts  = customers.reduce((s, c) => s + c.debt, 0);
  const totalExp    = expenses.reduce((s, e) => s + e.amount, 0);
  const totalProfit = transactions.filter(t => t.type === "sale").reduce((s, t) => s + (t.profit || 0), 0);
  const lowStock    = products.filter(p => p.stock <= settings.lowStockThreshold);
  const recentSales = transactions.filter(t => t.type === "sale").slice(0, 5);

  const stats = [
    { label: "إجمالي المبيعات", value: fmt(totalSales, settings.currency), icon: TrendingUp,  cls: "emerald", sub: `${transactions.filter(t => t.type === "sale").length} فاتورة` },
    { label: "صافي الأرباح",   value: fmt(totalProfit, settings.currency), icon: DollarSign, cls: "blue",    sub: "بعد تكلفة البضاعة" },
    { label: "ديون العملاء",   value: fmt(totalDebts, settings.currency),  icon: CreditCard, cls: "rose",    sub: `${customers.filter(c => c.debt > 0).length} عملاء` },
    { label: "المصروفات",      value: fmt(totalExp, settings.currency),    icon: Wallet,     cls: "amber",   sub: `${expenses.length} بند` },
  ];
  const icoColor = { emerald: C.emerald, blue: C.accentL, rose: C.rose, amber: C.amber };
  const bgColor  = { emerald: `rgba(16,185,129,.14)`, blue: `rgba(59,130,246,.14)`, rose: `rgba(244,63,94,.14)`, amber: `rgba(245,158,11,.14)` };

  return (
    <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 1200 }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: C.textP, marginBottom: 4 }}>لوحة التحكم</h1>
        <p style={{ fontSize: 12, color: C.textS }}>مرحبا في {settings.companyName} — {new Date().toLocaleDateString("ar-SA", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 14, marginBottom: 22 }}>
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.cls}`}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: bgColor[s.cls], display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}><s.icon size={19} color={icoColor[s.cls]} /></div>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.textP, marginBottom: 3 }}>{s.value}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.textS, marginBottom: 1 }}>{s.label}</div>
            <div style={{ fontSize: 11, color: C.textM }}>{s.sub}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 18 }}>
        <div style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 14, padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>آخر الفواتير</h3>
            <button onClick={() => navigate("sales-invoices")} style={{ background: "none", border: "none", cursor: "pointer", color: C.accentL, fontSize: 12, display: "flex", alignItems: "center", gap: 3 }}>عرض الكل <ChevronLeft size={12} /></button>
          </div>
          {recentSales.length === 0
            ? <div style={{ textAlign: "center", padding: "28px 0", color: C.textM, fontSize: 13 }}>لا توجد فواتير بعد</div>
            : recentSales.map(tx => (
              <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 0", borderBottom: `1px solid ${C.navyB}` }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: tx.isDebt ? "rgba(244,63,94,.1)" : "rgba(16,185,129,.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Receipt size={15} color={tx.isDebt ? C.rose : C.emerald} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.textP, marginBottom: 1 }}>{tx.invoiceNo}{tx.customer ? ` — ${tx.customer}` : ""}</div>
                  <div style={{ fontSize: 11, color: C.textS }}>{tx.items?.length} صنف · {fmtDate(tx.date)}</div>
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: tx.isDebt ? C.rose : C.emerald }}>{tx.grandTotal?.toFixed(2)}</div>
                  {tx.isDebt && <span className="chip chip-red" style={{ fontSize: 9 }}>دين</span>}
                </div>
              </div>
            ))
          }
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {lowStock.length > 0 && (
            <div style={{ background: "rgba(245,158,11,.07)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 14, padding: 15 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 11 }}><AlertTriangle size={15} color={C.amber} /><span style={{ fontSize: 13, fontWeight: 700, color: C.amber }}>مخزون منخفض ({lowStock.length})</span></div>
              {lowStock.slice(0, 5).map(p => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1px solid rgba(245,158,11,.1)` }}>
                  <span style={{ fontSize: 12, color: C.textP }}>{p.name}</span>
                  <span className="chip chip-amber">{parseFloat(p.stock).toFixed(3)} {p.unit}</span>
                </div>
              ))}
            </div>
          )}
          <div style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 14, padding: 15 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: C.textP, marginBottom: 11 }}>وصول سريع</h3>
            {[
              { label: "نقطة البيع",   icon: Receipt,     page: "sales-pos",            color: C.emerald },
              { label: "إضافة مخزون",  icon: PackageCheck, page: "inventory-stock",      color: C.accent },
              { label: "فاتورة شراء",  icon: Truck,       page: "purchases-inbound",     color: C.amber },
              { label: "الكشف المالي", icon: BarChart,    page: "accounting-statements", color: C.purple },
            ].map(item => (
              <button key={item.page} onClick={() => navigate(item.page)}
                style={{ width: "100%", background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 9, padding: "9px 13px", cursor: "pointer", display: "flex", alignItems: "center", gap: 9, marginBottom: 7, transition: "all .14s", color: C.textS, fontFamily: "'IBM Plex Sans Arabic',sans-serif" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = item.color; e.currentTarget.style.color = C.textP; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.navyB; e.currentTarget.style.color = C.textS; }}>
                <item.icon size={14} color={item.color} />
                <span style={{ fontSize: 13, fontWeight: 500 }}>{item.label}</span>
                <ChevronLeft size={12} style={{ marginRight: "auto" }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── inventory ─────────────────────────────────────────────
function InventoryPage({ products, settings, setProducts, subPage }) {
  const [search, setSearch]       = useState("");
  const [catFilter, setCatFilter] = useState("الكل");
  const [modal, setModal]         = useState(null);
  const [confirm, setConfirm]     = useState(null);
  const [viewMode, setViewMode]   = useState("grid");

  const filtered = products.filter(p => {
    const ms = !search || p.name.includes(search) || p.category.includes(search);
    const mc = catFilter === "الكل" || p.category === catFilter;
    return ms && mc;
  });
  const cats = ["الكل", ...CATEGORIES.filter(c => products.some(p => p.category === c))];

  if (subPage === "inventory-alerts") {
    const low = products.filter(p => p.stock <= settings.lowStockThreshold);
    return (
      <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 860 }}>
        <div style={{ marginBottom: 20 }}><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>تنبيهات المخزون المنخفض</h1><p style={{ fontSize: 12, color: C.textS }}>{low.length} منتج يحتاج إعادة تعبئة</p></div>
        {low.length === 0
          ? <div style={{ textAlign: "center", padding: "56px 0", color: C.textM }}><PackageCheck size={44} style={{ opacity: .3, margin: "0 auto 11px" }} /><div style={{ fontSize: 13 }}>جميع المنتجات متوفرة</div></div>
          : <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {low.map(p => (
              <div key={p.id} style={{ background: "rgba(245,158,11,.06)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 11, padding: "13px 16px", display: "flex", alignItems: "center", gap: 13 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(245,158,11,.14)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><AlertTriangle size={16} color={C.amber} /></div>
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: C.textP }}>{p.name}</div><div style={{ fontSize: 11, color: C.textS }}>{p.category}</div></div>
                <div style={{ textAlign: "left" }}><div style={{ fontSize: 16, fontWeight: 800, color: C.amber }}>{parseFloat(p.stock).toFixed(3)}</div><div style={{ fontSize: 10, color: C.textM }}>{p.unit}</div></div>
              </div>
            ))}
          </div>
        }
      </div>
    );
  }

  if (subPage === "inventory-categories") {
    const cc = {};
    products.forEach(p => { cc[p.category] = (cc[p.category] || 0) + 1; });
    return (
      <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 660 }}>
        <div style={{ marginBottom: 20 }}><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>فئات المنتجات</h1></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 11 }}>
          {CATEGORIES.map(c => (
            <div key={c} style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 13, padding: 15, display: "flex", alignItems: "center", gap: 11 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(6,182,212,.11)", display: "flex", alignItems: "center", justifyContent: "center" }}><Tag size={15} color={C.cyan} /></div>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: C.textP }}>{c}</div><div style={{ fontSize: 11, color: C.textS }}>{cc[c] || 0} منتج</div></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 1150 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>المخزون الحالي</h1><p style={{ fontSize: 12, color: C.textS }}>{products.length} منتج — {filtered.length} ظاهر</p></div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ display: "flex", background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 8, overflow: "hidden" }}>
            {["grid", "table"].map(v => (
              <button key={v} onClick={() => setViewMode(v)} style={{ padding: "6px 11px", border: "none", cursor: "pointer", background: viewMode === v ? C.accent : "transparent", color: viewMode === v ? "white" : C.textS, fontSize: 11, fontWeight: 600, fontFamily: "'IBM Plex Sans Arabic',sans-serif" }}>
                {v === "grid" ? <Boxes size={13} /> : <BarChart2 size={13} />}
              </button>
            ))}
          </div>
          <button className="btn-p" onClick={() => setModal({ type: "add" })}><Plus size={14} /> إضافة منتج</button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 9, marginBottom: 14 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Search size={14} style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", color: C.textM }} />
          <input className="input-dark" style={{ paddingRight: 32 }} placeholder="ابحث بالاسم أو الفئة..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="select-dark" style={{ width: 130 }} value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          {cats.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {viewMode === "grid" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 11 }}>
          {filtered.map(p => {
            const margin = p.sellingPrice > 0 && p.purchasePrice > 0 ? (((p.sellingPrice - p.purchasePrice) / p.purchasePrice) * 100).toFixed(0) : "0";
            const isLow  = p.stock <= settings.lowStockThreshold;
            return (
              <div key={p.id} className="prod-compact-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: C.accentGlow, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Package size={15} color={C.accentL} /></div>
                  <div style={{ display: "flex", gap: 5 }}>
                    <button onClick={() => setModal({ type: "edit", product: p })} style={{ background: C.accentGlow, border: "none", borderRadius: 6, padding: "5px 6px", cursor: "pointer" }}><Edit2 size={12} color={C.accentL} /></button>
                    <button onClick={() => setConfirm(p)} style={{ background: "rgba(244,63,94,.07)", border: "none", borderRadius: 6, padding: "5px 6px", cursor: "pointer" }}><Trash2 size={12} color={C.rose} /></button>
                  </div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.textP, marginBottom: 2, lineHeight: 1.3 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: C.textS, marginBottom: 8 }}>{p.category}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: C.textM }}>المخزون</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: isLow ? C.amber : C.textP }}>{isLow && "⚠ "}{parseFloat(p.stock).toFixed(3)} <span style={{ fontSize: 10, color: C.textM }}>{p.unit}</span></span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: C.textM }}>البيع</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.emerald }}>{p.sellingPrice.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: C.textM }}>الهامش</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: +margin > 30 ? C.emerald : +margin > 15 ? C.amber : C.rose }}>{margin}%</span>
                </div>
                {p.subUnits?.length > 0 && <div style={{ marginTop: 7 }}><span className="chip chip-cyan" style={{ fontSize: 10 }}><Scale size={9} /> {p.subUnits.length} وحدات فرعية</span></div>}
              </div>
            );
          })}
          {filtered.length === 0 && <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "48px 0", color: C.textM, fontSize: 13 }}>لا توجد منتجات مطابقة</div>}
        </div>
      )}

      {viewMode === "table" && (
        <div style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 14, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table className="desktop-table">
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.navyB}` }}>
                  {["المنتج","الفئة","المخزون","شراء","بيع","الهامش","تاريخ الدخول",""].map(h => (
                    <th key={h} style={{ padding: "11px 14px", fontSize: 11, fontWeight: 600, color: C.textM, textAlign: "right" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => {
                  const margin = p.sellingPrice > 0 && p.purchasePrice > 0 ? (((p.sellingPrice - p.purchasePrice) / p.purchasePrice) * 100).toFixed(0) : "0";
                  const isLow  = p.stock <= settings.lowStockThreshold;
                  return (
                    <tr key={p.id} className="trow" style={{ borderBottom: `1px solid ${C.navyB}` }}>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                          <div style={{ width: 30, height: 30, borderRadius: 8, background: C.accentGlow, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Package size={13} color={C.accentL} /></div>
                          <div><div style={{ fontSize: 12, fontWeight: 600, color: C.textP }}>{p.name}</div><div style={{ fontSize: 10, color: C.textM }}>{p.barcode}</div></div>
                        </div>
                      </td>
                      <td style={{ padding: "11px 14px" }}><span className="chip chip-blue">{p.category}</span></td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: isLow ? C.amber : C.textP }}>{isLow && <AlertTriangle size={11} style={{ marginLeft: 3, verticalAlign: "middle" }} />}{parseFloat(p.stock).toFixed(3)} <span style={{ fontSize: 10, color: C.textM }}>{p.unit}</span></td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: C.textS }}>{p.purchasePrice.toFixed(2)}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 600, color: C.emerald }}>{p.sellingPrice.toFixed(2)}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 600, color: +margin > 30 ? C.emerald : +margin > 15 ? C.amber : C.rose }}>{margin}%</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: C.textS }}>{p.dateAdded ? fmtDate(p.dateAdded) : "—"}</td>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ display: "flex", gap: 5 }}>
                          <button onClick={() => setModal({ type: "edit", product: p })} style={{ background: C.accentGlow, border: "none", borderRadius: 6, padding: "5px 7px", cursor: "pointer" }}><Edit2 size={12} color={C.accentL} /></button>
                          <button onClick={() => setConfirm(p)} style={{ background: "rgba(244,63,94,.07)", border: "none", borderRadius: 6, padding: "5px 7px", cursor: "pointer" }}><Trash2 size={12} color={C.rose} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <div style={{ textAlign: "center", padding: "44px", color: C.textM, fontSize: 13 }}>لا توجد منتجات مطابقة</div>}
        </div>
      )}

      {modal?.type === "add" && <Modal title="إضافة منتج" onClose={() => setModal(null)} icon={Plus} wide><ProductForm onSave={f => setProducts(p => [...p, { ...f, id: uid(), dateAdded: new Date().toISOString() }])} onClose={() => setModal(null)} /></Modal>}
      {modal?.type === "edit" && <Modal title="تعديل المنتج" onClose={() => setModal(null)} icon={Edit2} wide><ProductForm initial={modal.product} onSave={f => setProducts(p => p.map(x => x.id === modal.product.id ? { ...x, ...f } : x))} onClose={() => setModal(null)} /></Modal>}
      {confirm && <ConfirmDialog message={`هل تريد حذف "${confirm.name}"؟`} onConfirm={() => setProducts(p => p.filter(x => x.id !== confirm.id))} onClose={() => setConfirm(null)} />}
    </div>
  );
}

// ── purchases split screen ────────────────────────────────
function PurchasesPage({ subPage, products, setProducts, vendors, setVendors, transactions, setTransactions, settings }) {
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);
  const purchases = transactions.filter(t => t.type === "purchase");

  const [mode, setMode] = useState("list");
  const [form, setForm] = useState({
    productId:       String(products[0]?.id || ""),
    qty:             1,
    price:           parseFloat(products[0]?.purchasePrice || 0),
    vendorName:      vendors[0]?.name || "",
    date:            new Date().toISOString(),
    manualName:      "",
    manualUnit:      "وحدة",
    manualCategory:  "أخرى",
  });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const [saved, setSaved] = useState(false);

  const manualMatch = form.manualName.trim()
    ? products.find(p => p.name.trim().toLowerCase() === form.manualName.trim().toLowerCase())
    : null;

  const handlePurchaseSave = () => {
    if (mode === "manual" && !form.manualName.trim()) return alert("أدخل اسم المنتج");
    const qty   = parseFloat(form.qty)   || 0;
    const price = parseFloat(form.price) || 0;
    if (qty <= 0) return alert("الكمية يجب أن تكون أكبر من صفر");

    let finalId = null, finalName = "";

    if (mode === "manual") {
      const norm = form.manualName.trim().toLowerCase();
      const ex   = products.find(p => p.name.trim().toLowerCase() === norm);
      if (ex) {
        finalId = ex.id; finalName = ex.name;
        setProducts(p => p.map(x => x.id === ex.id
          ? { ...x, stock: parseFloat((x.stock + qty).toFixed(6)) }
          : x));
      } else {
        const nid = uid();
        finalId = nid; finalName = form.manualName.trim();
        setProducts(p => [...p, {
          id:            nid,
          name:          form.manualName.trim(),
          category:      form.manualCategory || "أخرى",
          stock:         parseFloat(qty.toFixed(6)),
          purchasePrice: price,
          sellingPrice:  parseFloat((price * 1.5).toFixed(2)),
          unit:          form.manualUnit || "وحدة",
          barcode:       uid().slice(-7),
          dateAdded:     new Date().toISOString(),
          subUnits:      [],
        }]);
      }
    } else {
      const found = products.find(p => String(p.id) === String(form.productId));
      if (!found) return alert("المنتج غير موجود");
      finalId = found.id; finalName = found.name;
      setProducts(p => p.map(x => String(x.id) === String(form.productId)
        ? { ...x, stock: parseFloat((x.stock + qty).toFixed(6)) }
        : x));
    }

    const tx = {
      id:            uid(),
      type:          "purchase",
      productId:     finalId,
      productName:   finalName,
      vendorName:    form.vendorName || "",
      qty:           qty,
      price:         price,
      total:         parseFloat((qty * price).toFixed(2)),
      date:          form.date || new Date().toISOString(),
      isManualEntry: mode === "manual",
    };
    setTransactions(p => [tx, ...p]);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setForm(f => ({ ...f, qty: 1, manualName: "", price: mode === "manual" ? 0 : f.price }));
  };

  const handleDeletePurchase = (t) => {
    setProducts(p => p.map(x => String(x.id) === String(t.productId)
      ? { ...x, stock: parseFloat(Math.max(0, x.stock - t.qty).toFixed(6)) }
      : x));
    setTransactions(p => p.filter(tx => tx.id !== t.id));
    setConfirm(null);
  };

  if (subPage === "purchases-vendors") {
    return (
      <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 860 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>الموردون</h1><p style={{ fontSize: 12, color: C.textS }}>{vendors.length} مورد</p></div>
          <button className="btn-p" onClick={() => setModal({ type: "addVendor" })}><Plus size={14} /> إضافة مورد</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 13 }}>
          {vendors.map(v => (
            <div key={v.id} style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 13, padding: 17 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 13 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: "rgba(245,158,11,.11)", display: "flex", alignItems: "center", justifyContent: "center" }}><Truck size={16} color={C.amber} /></div>
                  <div><div style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>{v.name}</div><div style={{ fontSize: 11, color: C.textS }}>{v.city}</div></div>
                </div>
                <button onClick={() => setConfirm(v)} style={{ background: "none", border: "none", cursor: "pointer", color: C.textM, padding: 3 }}><Trash2 size={13} /></button>
              </div>
              <div style={{ display: "flex", gap: 7 }}>
                <span className="chip chip-gray">{v.phone}</span>
                {v.balance > 0 && <span className="chip chip-red">دين: {v.balance}</span>}
              </div>
            </div>
          ))}
        </div>
        {modal?.type === "addVendor" && <Modal title="إضافة مورد" onClose={() => setModal(null)} icon={Truck}><VendorForm onSave={f => { setVendors(p => [...p, { ...f, id: uid() }]); setModal(null); }} onClose={() => setModal(null)} /></Modal>}
        {confirm && <ConfirmDialog message={`حذف المورد "${confirm.name}"؟`} onConfirm={() => setVendors(p => p.filter(v => v.id !== confirm.id))} onClose={() => setConfirm(null)} />}
      </div>
    );
  }

  return (
    <div className="purchases-split" style={{ display: "flex", height: "100%", gap: 0, overflow: "hidden" }}>
      <div className="purchases-form-panel" style={{ width: 360, flexShrink: 0, borderLeft: `1px solid ${C.navyB}`, display: "flex", flexDirection: "column", overflow: "hidden", background: C.navyL }}>
        <div style={{ padding: "16px 16px 12px", borderBottom: `1px solid ${C.navyB}`, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}><LogIn size={15} color={C.amber} /><span style={{ fontSize: 14, fontWeight: 700, color: C.textP }}>تسجيل وارد جديد</span></div>
          <p style={{ fontSize: 11, color: C.textS }}>يتم تحديث المخزون تلقائياً بعد الحفظ</p>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px" }}>
          <div style={{ display: "flex", background: C.navy, borderRadius: 9, overflow: "hidden", border: `1px solid ${C.navyB}`, marginBottom: 14 }}>
            {[["list","من قائمة",C.accent],["manual","إدخال يدوي",C.purple]].map(([v,l,col]) => (
              <button key={v} onClick={() => setMode(v)}
                style={{ flex: 1, padding: "9px", fontSize: 12, fontWeight: 600, cursor: "pointer", border: "none", background: mode === v ? col : "transparent", color: mode === v ? "white" : C.textS, transition: "all .14s", fontFamily: "'IBM Plex Sans Arabic',sans-serif" }}>
                {l}
              </button>
            ))}
          </div>

          {mode === "list" && (
            <div style={{ marginBottom: 13 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>اختر المنتج</label>
              <select className="select-dark" value={form.productId}
                onChange={e => { const found = products.find(p => String(p.id) === String(e.target.value)); setF("productId", e.target.value); if (found) setF("price", found.purchasePrice); }}>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} — {parseFloat(p.stock).toFixed(3)} {p.unit}</option>)}
              </select>
              {form.productId && (() => { const p = products.find(x => String(x.id) === String(form.productId)); return p ? (
                <div style={{ marginTop: 7, padding: "7px 11px", background: C.accentGlow, border: `1px solid ${C.accentL}30`, borderRadius: 7, display: "flex", alignItems: "center", gap: 7 }}>
                  <Package size={12} color={C.accentL} />
                  <span style={{ fontSize: 11, color: C.accentL }}>المخزون الحالي: {parseFloat(p.stock).toFixed(3)} {p.unit}</span>
                </div>
              ) : null; })()}
            </div>
          )}

          {mode === "manual" && (
            <div style={{ marginBottom: 13 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>اسم المنتج *</label>
              <input className="input-dark" placeholder="اكتب اسم المنتج..." value={form.manualName} onChange={e => setF("manualName", e.target.value)} />
              {manualMatch && (
                <div style={{ marginTop: 7, padding: "9px 12px", background: "rgba(16,185,129,.09)", border: "1px solid rgba(16,185,129,.22)", borderRadius: 9, display: "flex", gap: 8 }}>
                  <CheckCircle2 size={14} color={C.emerald} style={{ flexShrink: 0 }} />
                  <div><div style={{ fontSize: 12, fontWeight: 600, color: C.emerald }}>منتج موجود في المخزن</div><div style={{ fontSize: 11, color: C.textS, marginTop: 1 }}>سيتم زيادة كمية «{manualMatch.name}»</div></div>
                </div>
              )}
              {form.manualName.trim() && !manualMatch && (
                <div style={{ marginTop: 7, padding: "9px 12px", background: "rgba(139,92,246,.09)", border: "1px solid rgba(139,92,246,.22)", borderRadius: 9, display: "flex", gap: 8 }}>
                  <Plus size={14} color={C.purple} style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: C.purple }}>منتج جديد — سيُضاف أوتوماتيك</div>
                    <div style={{ fontSize: 11, color: C.textS, marginTop: 1 }}>سعر بيع مبدئي: {(parseFloat(form.price || 0) * 1.5).toFixed(2)}</div>
                  </div>
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الفئة</label>
                  <select className="select-dark" value={form.manualCategory} onChange={e => setF("manualCategory", e.target.value)}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الوحدة</label>
                  <input className="input-dark" placeholder="كيلو / علبة" value={form.manualUnit} onChange={e => setF("manualUnit", e.target.value)} />
                </div>
              </div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 11 }}>
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الكمية</label>
              <input type="number" min="0.001" step="0.001" className="input-dark" value={form.qty} onChange={e => setF("qty", e.target.value)} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>سعر الشراء</label>
              <input type="number" min="0" step="0.01" className="input-dark" value={form.price} onChange={e => setF("price", e.target.value)} />
            </div>
          </div>
          <div style={{ marginBottom: 11 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>المورد</label>
            <select className="select-dark" value={form.vendorName} onChange={e => setF("vendorName", e.target.value)}>
              <option value="">— بدون مورد —</option>
              {vendors.map(v => <option key={v.id} value={v.name}>{v.name}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}><Calendar size={11} color={C.cyan} /> التاريخ</label>
            <input type="date" className="input-dark" style={{ direction: "ltr", textAlign: "right" }} value={toLocalDateStr(form.date)} onChange={e => { const d = new Date(e.target.value); if (!isNaN(d.getTime())) setF("date", d.toISOString()); }} />
          </div>
          <div style={{ background: C.accentGlow, border: `1px solid ${C.accentL}25`, borderRadius: 11, padding: "11px 14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: C.textS }}>إجمالي الفاتورة:</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: C.accentL }}>{((parseFloat(form.qty)||0)*(parseFloat(form.price)||0)).toFixed(2)} {settings.currency}</span>
            </div>
          </div>
        </div>
        <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.navyB}`, flexShrink: 0, background: C.navyL }}>
          <button onClick={handlePurchaseSave}
            style={{ width: "100%", padding: "11px", borderRadius: 10, border: "none", cursor: "pointer", background: saved ? C.emerald : `linear-gradient(135deg,${C.accent},${C.purple})`, color: "white", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontFamily: "'IBM Plex Sans Arabic',sans-serif", transition: "all .2s" }}>
            {saved ? <><CheckCircle2 size={15} /> تم الحفظ!</> : <><LogIn size={14} /> تأكيد وحفظ</>}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "14px 18px 11px", borderBottom: `1px solid ${C.navyB}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0, background: C.navyL }}>
          <div><span style={{ fontSize: 14, fontWeight: 700, color: C.textP }}>سجل الواردات</span><span style={{ fontSize: 12, color: C.textS, marginRight: 8 }}>{purchases.length} عملية</span></div>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { label:"الإجمالي", val:fmt(purchases.reduce((s,t)=>s+t.total,0),settings.currency), color:C.amber },
              { label:"عمليات",  val:purchases.length, color:C.accentL },
              { label:"منتجات",  val:new Set(purchases.map(t=>t.productId)).size, color:C.cyan },
            ].map(s => (
              <div key={s.label} style={{ background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 9, padding: "6px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: C.textM }}>{s.label}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.val}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          <div style={{ overflowX: "auto" }}>
            <table className="desktop-table">
              <thead style={{ position: "sticky", top: 0, background: C.card, zIndex: 2 }}>
                <tr style={{ borderBottom: `1px solid ${C.navyB}` }}>
                  {["المنتج","المورد","الكمية","السعر","الإجمالي","التاريخ","نوع",""].map(h => (
                    <th key={h} style={{ padding: "10px 14px", fontSize: 11, fontWeight: 600, color: C.textM, textAlign: "right" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {purchases.map(t => (
                  <tr key={t.id} className="trow" style={{ borderBottom: `1px solid ${C.navyB}` }}>
                    <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600, color: C.textP }}>{t.productName}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: C.textS }}>{t.vendorName||"—"}</td>
                    <td style={{ padding: "11px 14px", fontSize: 13, color: C.accentL }}>{parseFloat(t.qty).toFixed(3)}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: C.textS }}>{parseFloat(t.price).toFixed(2)}</td>
                    <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: C.amber }}>{parseFloat(t.total).toFixed(2)}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: C.textS }}>{fmtDate(t.date)}</td>
                    <td style={{ padding: "11px 14px" }}>{t.isManualEntry ? <span className="chip chip-purple">يدوي</span> : <span className="chip chip-gray">قائمة</span>}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <button onClick={() => setConfirm(t)} style={{ background: "rgba(244,63,94,.08)", border: "1px solid rgba(244,63,94,.15)", borderRadius: 6, padding: "4px 7px", cursor: "pointer", color: C.rose, display: "flex", alignItems: "center" }}><Trash2 size={12} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="m-cards">
            {purchases.map(t => (
              <div key={t.id} className="m-card">
                <div className="m-card-hdr">
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(245,158,11,.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Truck size={14} color={C.amber} /></div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>{t.productName}</div><div style={{ fontSize: 11, color: C.textS }}>{t.vendorName||"—"}</div></div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {t.isManualEntry && <span className="chip chip-purple" style={{ fontSize: 10 }}>يدوي</span>}
                    <button onClick={() => setConfirm(t)} style={{ background: "rgba(244,63,94,.08)", border: "none", borderRadius: 6, padding: "5px 7px", cursor: "pointer", color: C.rose, display: "flex", alignItems: "center" }}><Trash2 size={12} /></button>
                  </div>
                </div>
                <div className="m-card-row"><span style={{ fontSize: 11, color: C.textM }}>الكمية</span><span style={{ fontSize: 13, fontWeight: 600, color: C.textP }}>{parseFloat(t.qty).toFixed(3)}</span></div>
                <div className="m-card-row"><span style={{ fontSize: 11, color: C.textM }}>الإجمالي</span><span style={{ fontSize: 14, fontWeight: 800, color: C.amber }}>{parseFloat(t.total).toFixed(2)} {settings.currency}</span></div>
              </div>
            ))}
          </div>
          {purchases.length === 0 && <div style={{ textAlign: "center", padding: "48px", color: C.textM, fontSize: 13 }}>لا توجد واردات — استخدم الفورم على اليسار</div>}
        </div>
      </div>
      {confirm && <ConfirmDialog message={`حذف هذه العملية؟ سيتم خصم ${parseFloat(confirm.qty||0).toFixed(3)} وحدة من المخزن.`} onConfirm={() => handleDeletePurchase(confirm)} onClose={() => setConfirm(null)} />}
    </div>
  );
}

function VendorForm({ onSave, onClose }) {
  const [form, setForm] = useState({ name: "", phone: "", city: "", balance: 0 });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
      {[["name","اسم المورد *"],["phone","رقم الهاتف"],["city","المدينة"]].map(([k,l]) => (
        <div key={k}><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>{l}</label><input className="input-dark" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} /></div>
      ))}
      <div style={{ display: "flex", gap: 9 }}>
        <button className="btn-p" style={{ flex: 1, justifyContent: "center" }} onClick={() => { if (!form.name) return; onSave(form); }}><Check size={13} /> حفظ</button>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>إلغاء</button>
      </div>
    </div>
  );
}

// ── sales invoices ────────────────────────────────────────
function SalesInvoicesPage({ transactions, setTransactions, setProducts, settings }) {
  const sales  = transactions.filter(t => t.type === "sale");
  const [filter, setFilter] = useState("all");
  const [del, setDel] = useState(null);
  const filtered = sales.filter(t => filter === "paid" ? !t.isDebt : filter === "debt" ? t.isDebt : true);

  const delInvoice = (inv) => {
    setProducts(p => p.map(x => {
      const d = (inv.items||[]).filter(i => i.productId === x.id).reduce((s,i) => s + i.stockDeduct * i.qty, 0);
      return d > 0 ? { ...x, stock: parseFloat((x.stock + d).toFixed(6)) } : x;
    }));
    setTransactions(p => p.filter(t => t.id !== inv.id));
    setDel(null);
  };

  return (
    <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 1100 }}>
      <div style={{ marginBottom: 18 }}><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>فواتير المبيعات</h1><p style={{ fontSize: 12, color: C.textS }}>{sales.length} فاتورة</p></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 13, marginBottom: 18 }}>
        {[
          { label:"إجمالي الإيرادات", value:fmt(filtered.reduce((s,t)=>s+(t.grandTotal||0),0),settings.currency), color:C.emerald },
          { label:"صافي الأرباح",    value:fmt(filtered.reduce((s,t)=>s+(t.profit||0),0),settings.currency),     color:C.accentL },
          { label:"عدد الفواتير",    value:filtered.length,                                                       color:C.amber },
        ].map(s => (
          <div key={s.label} style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 13, padding: 15 }}>
            <div style={{ fontSize: 11, color: C.textS, marginBottom: 5 }}>{s.label}</div>
            <div style={{ fontSize: 19, fontWeight: 800, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 7, marginBottom: 14 }}>
        {[["all","الكل"],["paid","مدفوعة"],["debt","آجل"]].map(([id,label]) => (
          <button key={id} onClick={() => setFilter(id)} style={{ padding: "6px 14px", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", border: "none", background: filter === id ? C.accent : C.navyM, color: filter === id ? "white" : C.textS }}>{label}</button>
        ))}
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 14, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table className="desktop-table">
            <thead><tr style={{ borderBottom: `1px solid ${C.navyB}` }}>{["رقم الفاتورة","العميل","التاريخ","الأصناف","الإجمالي","الربح","الحالة",""].map(h => <th key={h} style={{ padding: "10px 14px", fontSize: 11, fontWeight: 600, color: C.textM, textAlign: "right" }}>{h}</th>)}</tr></thead>
            <tbody>
              {filtered.map(tx => (
                <tr key={tx.id} className="trow" style={{ borderBottom: `1px solid ${C.navyB}` }}>
                  <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 700, color: C.accentL }}>{tx.invoiceNo}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13, color: C.textP }}>{tx.customer||"—"}</td>
                  <td style={{ padding: "11px 14px", fontSize: 12, color: C.textS }}>{fmtDate(tx.date)}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13, color: C.textP }}>{tx.items?.length||0}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: C.emerald }}>{(tx.grandTotal||0).toFixed(2)}</td>
                  <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 600, color: (tx.profit||0) > 0 ? C.accentL : C.rose }}>{(tx.profit||0).toFixed(2)}</td>
                  <td style={{ padding: "11px 14px" }}><span className={`chip ${tx.isDebt ? "chip-red" : "chip-green"}`}>{tx.isDebt ? "آجل" : "مدفوع"}</span></td>
                  <td style={{ padding: "11px 14px" }}><button onClick={() => setDel(tx)} style={{ background: "rgba(244,63,94,.08)", border: "1px solid rgba(244,63,94,.15)", borderRadius: 6, padding: "4px 7px", cursor: "pointer", color: C.rose, display: "flex", alignItems: "center" }}><Trash2 size={12} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: "44px", color: C.textM, fontSize: 13 }}>لا توجد فواتير</div>}
      </div>
      {del && <ConfirmDialog message={`حذف الفاتورة "${del.invoiceNo}"؟ سيتم إرجاع الكميات للمخزون.`} onConfirm={() => delInvoice(del)} onClose={() => setDel(null)} />}
    </div>
  );
}

// ── profit reports ────────────────────────────────────────
function ProfitReportsPage({ transactions, settings }) {
  const sales = transactions.filter(t => t.type === "sale");
  const map   = {};
  sales.forEach(tx => (tx.items||[]).forEach(item => {
    if (!map[item.name]) map[item.name] = { revenue: 0, profit: 0, qty: 0 };
    map[item.name].revenue += item.total;
    map[item.name].profit  += (item.price - item.purchasePrice) * item.qty;
    map[item.name].qty     += item.qty;
  }));
  const sorted = Object.entries(map).sort((a,b) => b[1].profit - a[1].profit);
  return (
    <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 860 }}>
      <div style={{ marginBottom: 18 }}><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>تقارير الأرباح</h1><p style={{ fontSize: 12, color: C.textS }}>أداء المنتجات وتحليل الربحية</p></div>
      {sorted.length === 0
        ? <div style={{ textAlign: "center", padding: "56px 0", color: C.textM, fontSize: 13 }}>لا توجد بيانات مبيعات بعد</div>
        : <div style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 14, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table className="desktop-table">
              <thead><tr style={{ borderBottom: `1px solid ${C.navyB}` }}>{["#","المنتج","الكمية","الإيرادات","الربح","نسبة الربح"].map(h => <th key={h} style={{ padding: "10px 14px", fontSize: 11, fontWeight: 600, color: C.textM, textAlign: "right" }}>{h}</th>)}</tr></thead>
              <tbody>
                {sorted.map(([name,data],i) => {
                  const margin = data.revenue > 0 ? ((data.profit/data.revenue)*100).toFixed(0) : 0;
                  return (
                    <tr key={name} className="trow" style={{ borderBottom: `1px solid ${C.navyB}` }}>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: C.textM }}>#{i+1}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600, color: C.textP }}>{name}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, color: C.accentL }}>{parseFloat(data.qty).toFixed(3)}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600, color: C.textP }}>{data.revenue.toFixed(2)}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: C.emerald }}>{data.profit.toFixed(2)}</td>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                          <div style={{ flex: 1, height: 5, background: C.navyM, borderRadius: 999, overflow: "hidden" }}><div style={{ width: `${Math.min(100,+margin)}%`, height: "100%", background: +margin>30 ? C.emerald : C.amber, borderRadius: 999 }} /></div>
                          <span style={{ fontSize: 11, fontWeight: 600, color: +margin>30 ? C.emerald : C.amber, minWidth: 28 }}>{margin}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  );
}

// ── accounting ────────────────────────────────────────────
function AccountingPage({ subPage, transactions, expenses, setExpenses, customers, setCustomers, settings }) {
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);

  if (subPage === "accounting-expenses") {
    const total = expenses.reduce((s,e) => s+e.amount, 0);
    return (
      <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 860 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
          <div><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>المصروفات</h1><p style={{ fontSize: 12, color: C.textS }}>إجمالي: {fmt(total,settings.currency)}</p></div>
          <button className="btn-p" onClick={() => setModal({ type:"add" })}><Plus size={14} /> إضافة مصروف</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {expenses.map(e => (
            <div key={e.id} style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 11, padding: "13px 16px", display: "flex", alignItems: "center", gap: 13 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(244,63,94,.09)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Wallet size={15} color={C.rose} /></div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: C.textP, marginBottom: 2 }}>{e.title}</div><div style={{ display: "flex", gap: 7 }}><span className="chip chip-gray">{e.category}</span><span style={{ fontSize: 11, color: C.textM }}>{fmtDate(e.date)}</span></div></div>
              <div style={{ textAlign: "left", display: "flex", alignItems: "center", gap: 9 }}><span style={{ fontSize: 15, fontWeight: 700, color: C.rose }}>{e.amount.toFixed(2)}</span><button onClick={() => setConfirm(e)} style={{ background: "none", border: "none", cursor: "pointer", color: C.textM }}><Trash2 size={13} /></button></div>
            </div>
          ))}
        </div>
        {modal?.type==="add" && <Modal title="إضافة مصروف" onClose={() => setModal(null)} icon={Wallet}><ExpenseForm onSave={f => { setExpenses(p => [...p, { ...f, id:uid(), date:new Date().toISOString() }]); setModal(null); }} onClose={() => setModal(null)} /></Modal>}
        {confirm && <ConfirmDialog message={`حذف "${confirm.title}"؟`} onConfirm={() => setExpenses(p => p.filter(e => e.id!==confirm.id))} onClose={() => setConfirm(null)} />}
      </div>
    );
  }

  if (subPage === "accounting-debts") {
    const total = customers.reduce((s,c) => s+c.debt, 0);
    return (
      <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 860 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
          <div><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>ديون العملاء</h1><p style={{ fontSize: 12, color: C.textS }}>إجمالي المديونيات: {fmt(total,settings.currency)}</p></div>
          <button className="btn-p" onClick={() => setModal({ type:"add" })}><Plus size={14} /> إضافة عميل</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 13 }}>
          {customers.map(c => (
            <div key={c.id} style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 13, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 11 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: C.accentGlow, display: "flex", alignItems: "center", justifyContent: "center" }}><Users size={16} color={C.accentL} /></div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: C.textS }}>{c.city}</div>
                  </div>
                </div>
                <button onClick={() => setConfirm(c)} style={{ background: "none", border: "none", cursor: "pointer", color: C.textM, padding: 3 }}><Trash2 size={13} /></button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                {c.phone && <span className="chip chip-gray">{c.phone}</span>}
                {c.debt > 0 ? <span className="chip chip-red">مديونية: {c.debt.toFixed(2)}</span> : <span className="chip chip-green">لا يوجد دين</span>}
              </div>
              {c.debt > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(244,63,94,.06)", border: "1px solid rgba(244,63,94,.15)", borderRadius: 8, padding: "8px 11px" }}>
                  <span style={{ fontSize: 11, color: C.textS }}>المبلغ المستحق:</span>
                  <span style={{ fontSize: 15, fontWeight: 800, color: C.rose }}>{c.debt.toFixed(2)} {settings.currency}</span>
                </div>
              )}
            </div>
          ))}
        </div>
        {customers.length === 0 && <div style={{ textAlign: "center", padding: "48px", color: C.textM, fontSize: 13 }}>لا يوجد عملاء بعد</div>}
        {modal?.type==="add" && <Modal title="إضافة عميل" onClose={() => setModal(null)} icon={Users}><CustomerForm onSave={f => { setCustomers(p => [...p, { ...f, id:uid() }]); setModal(null); }} onClose={() => setModal(null)} /></Modal>}
        {confirm && <ConfirmDialog message={`حذف "${confirm.name}"؟`} onConfirm={() => setCustomers(p => p.filter(c => c.id!==confirm.id))} onClose={() => setConfirm(null)} />}
      </div>
    );
  }

  const totalSales     = transactions.filter(t => t.type==="sale" && !t.isDebt).reduce((s,t) => s+t.grandTotal, 0);
  const totalDebtSales = transactions.filter(t => t.type==="sale" &&  t.isDebt).reduce((s,t) => s+t.grandTotal, 0);
  const totalExp       = expenses.reduce((s,e) => s+e.amount, 0);
  const grossProfit    = transactions.filter(t => t.type==="sale").reduce((s,t) => s+(t.profit||0), 0);
  const netProfit      = grossProfit - totalExp;

  return (
    <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 860 }}>
      <div style={{ marginBottom: 18 }}><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>الكشوف المالية</h1></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label:"مبيعات نقدية",  val:totalSales,     color:C.emerald },
          { label:"مبيعات آجلة",   val:totalDebtSales, color:C.amber },
          { label:"المصروفات",     val:totalExp,        color:C.rose },
          { label:"صافي الربح",    val:netProfit,       color:netProfit>=0?C.emerald:C.rose },
        ].map(s => (
          <div key={s.label} style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 13, padding: 15 }}>
            <div style={{ fontSize: 11, color: C.textS, marginBottom: 5 }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.val.toFixed(2)} {settings.currency}</div>
          </div>
        ))}
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 14, padding: 22 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textP, marginBottom: 18 }}>قائمة الدخل</h3>
        {[
          ["إجمالي المبيعات",         totalSales+totalDebtSales,                                     C.emerald],
          ["تكلفة البضاعة المباعة",   grossProfit>0 ? totalSales+totalDebtSales-grossProfit : 0,     C.rose],
          ["مجمل الربح",              grossProfit,                                                   C.accentL],
          ["المصروفات التشغيلية",     totalExp,                                                      C.rose],
          ["صافي الربح",              netProfit,                                                     netProfit>=0?C.emerald:C.rose],
        ].map(([label,value,color],i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: i<4 ? `1px solid ${C.navyB}` : "none", marginTop: i===4 ? 7 : 0 }}>
            <span style={{ fontSize: 13, color: i===4 ? C.textP : C.textS, fontWeight: i===4 ? 700 : 400 }}>{label}</span>
            <span style={{ fontSize: i===4 ? 17 : 13, fontWeight: i===4 ? 800 : 600, color }}>{value.toFixed(2)} {settings.currency}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExpenseForm({ onSave, onClose }) {
  const [form, setForm] = useState({ title: "", amount: 0, category: EXPENSE_CATS[0] });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
      <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>البند *</label><input className="input-dark" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="مثال: إيجار المستودع" /></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
        <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>المبلغ</label><input type="number" min="0" step="0.01" className="input-dark" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: parseFloat(e.target.value)||0 }))} /></div>
        <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الفئة</label><select className="select-dark" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>{EXPENSE_CATS.map(c => <option key={c}>{c}</option>)}</select></div>
      </div>
      <div style={{ display: "flex", gap: 9 }}>
        <button className="btn-p" style={{ flex: 1, justifyContent: "center" }} onClick={() => { if (!form.title) return; onSave(form); }}><Check size={13} /> حفظ</button>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>إلغاء</button>
      </div>
    </div>
  );
}

function CustomerForm({ onSave, onClose }) {
  const [form, setForm] = useState({ name: "", phone: "", city: "", debt: 0 });
  const handleSave = () => {
    if (!form.name.trim()) return alert("أدخل اسم العميل");
    onSave({ ...form, debt: parseFloat(form.debt) || 0 });
    onClose();
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
      <div>
        <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>اسم العميل *</label>
        <input className="input-dark" placeholder="مثال: مطعم النخبة" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>رقم الهاتف</label>
          <input className="input-dark" placeholder="05xxxxxxxx" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>المدينة</label>
          <input className="input-dark" placeholder="الرياض" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
        </div>
      </div>
      <div>
        <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>المديونية الابتدائية</label>
        <input type="number" min="0" step="0.01" className="input-dark" placeholder="0.00" value={form.debt} onChange={e => setForm(f => ({ ...f, debt: e.target.value }))} />
      </div>
      <div style={{ background: "rgba(244,63,94,.06)", border: "1px solid rgba(244,63,94,.15)", borderRadius: 8, padding: "9px 13px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12, color: C.textS }}>المبلغ المستحق:</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: parseFloat(form.debt) > 0 ? C.rose : C.emerald }}>{(parseFloat(form.debt)||0).toFixed(2)} {""}</span>
      </div>
      <div style={{ display: "flex", gap: 9 }}>
        <button className="btn-p" style={{ flex: 1, justifyContent: "center" }} onClick={handleSave}><Check size={13} /> إضافة العميل</button>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>إلغاء</button>
      </div>
    </div>
  );
}

// ── automation ────────────────────────────────────────────
function AutomationPage() {
  const TRIGGERS = [{value:"low_stock",label:"مخزون منخفض",icon:"📦"},{value:"new_sale",label:"بيع جديد",icon:"🛒"},{value:"new_purchase",label:"شراء جديد",icon:"🚚"},{value:"new_debt",label:"دين جديد",icon:"💳"}];
  const ACTIONS  = [{value:"send_alert",label:"إرسال تنبيه",icon:"🔔"},{value:"create_report",label:"إنشاء تقرير",icon:"📊"},{value:"reorder",label:"طلب إعادة تعبئة",icon:"🔄"},{value:"mark_customer",label:"تمييز العميل",icon:"⭐"}];
  const [flows, setFlows] = useState([
    { id:"f1", trigger:"low_stock", action:"send_alert",   active:true,  label:"تنبيه عند نقص المخزون" },
    { id:"f2", trigger:"new_debt",  action:"mark_customer", active:false, label:"تمييز عملاء الدين" },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [nf, setNf] = useState({ trigger:"low_stock", action:"send_alert", label:"" });
  const addFlow = () => { if (!nf.label.trim()) { alert("أدخل اسماً"); return; } setFlows(p => [...p, { ...nf, id:uid(), active:true }]); setShowModal(false); setNf({ trigger:"low_stock", action:"send_alert", label:"" }); };
  return (
    <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 780 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>منشئ التدفقات التلقائية</h1><p style={{ fontSize: 12, color: C.textS }}>اربط المحفزات بالإجراءات لأتمتة العمليات</p></div>
        <button className="btn-p" onClick={() => setShowModal(true)}><Plus size={14} /> تدفق جديد</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {flows.map(flow => {
          const tr = TRIGGERS.find(t => t.value===flow.trigger)||TRIGGERS[0];
          const ac = ACTIONS.find(a => a.value===flow.action)||ACTIONS[0];
          return (
            <div key={flow.id} style={{ background: C.card, border: `1px solid ${flow.active ? C.accent : C.navyB}`, borderRadius: 14, padding: 18, transition: "border-color .2s", opacity: flow.active ? 1 : .7 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: flow.active ? C.accentGlow : "rgba(255,255,255,.04)", display: "flex", alignItems: "center", justifyContent: "center" }}><Zap size={15} color={flow.active ? C.accentL : C.textM} /></div>
                  <div><div style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>{flow.label}</div><div style={{ fontSize: 11, color: C.textM }}>تدفق تلقائي</div></div>
                </div>
                <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
                  <div onClick={() => setFlows(p => p.map(f => f.id===flow.id ? { ...f, active:!f.active } : f))} style={{ width: 42, height: 22, borderRadius: 999, cursor: "pointer", background: flow.active ? C.emerald : C.navyB, position: "relative", transition: "background .2s", flexShrink: 0 }}>
                    <div style={{ width: 16, height: 16, borderRadius: "50%", background: "white", position: "absolute", top: 3, transition: "right .2s", right: flow.active ? 3 : 23, boxShadow: "0 1px 4px rgba(0,0,0,.3)" }} />
                  </div>
                  <button onClick={() => setFlows(p => p.filter(f => f.id!==flow.id))} style={{ background: "rgba(244,63,94,.09)", border: "1px solid rgba(244,63,94,.2)", borderRadius: 7, padding: "4px 7px", cursor: "pointer", color: C.rose, display: "flex", alignItems: "center" }}><Trash2 size={12} /></button>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ flex: 1, background: C.navyM, border: `1px solid ${C.accent}30`, borderRadius: 10, padding: "11px 13px" }}><div style={{ fontSize: 9, color: C.accentL, fontWeight: 700, marginBottom: 5 }}>◉ محفّز</div><div style={{ display: "flex", alignItems: "center", gap: 7 }}><span style={{ fontSize: 16 }}>{tr.icon}</span><span style={{ fontSize: 13, fontWeight: 600, color: C.textP }}>{tr.label}</span></div></div>
                <span style={{ fontSize: 16, color: C.textM }}>→</span>
                <div style={{ flex: 1, background: C.navyM, border: "1px solid rgba(16,185,129,.3)", borderRadius: 10, padding: "11px 13px" }}><div style={{ fontSize: 9, color: "#34d399", fontWeight: 700, marginBottom: 5 }}>▶ إجراء</div><div style={{ display: "flex", alignItems: "center", gap: 7 }}><span style={{ fontSize: 16 }}>{ac.icon}</span><span style={{ fontSize: 13, fontWeight: 600, color: C.textP }}>{ac.label}</span></div></div>
              </div>
              <div style={{ marginTop: 10, display: "flex", justifyContent: "flex-end" }}><span className={flow.active ? "chip chip-green" : "chip chip-gray"}>{flow.active ? "● نشط" : "○ موقوف"}</span></div>
            </div>
          );
        })}
        {flows.length === 0 && <div style={{ textAlign: "center", padding: "56px 0", color: C.textM }}><Workflow size={44} style={{ opacity: .2, margin: "0 auto 11px", display: "block" }} /><div style={{ fontSize: 13 }}>لا توجد تدفقات</div></div>}
      </div>
      {showModal && (
        <Modal title="إنشاء تدفق جديد" onClose={() => setShowModal(false)} icon={Workflow}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>اسم التدفق *</label><input className="input-dark" placeholder="مثال: تنبيه نقص المخزون" value={nf.label} onChange={e => setNf(f => ({ ...f, label: e.target.value }))} /></div>
            <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>المحفّز</label><select className="select-dark" value={nf.trigger} onChange={e => setNf(f => ({ ...f, trigger: e.target.value }))}>{TRIGGERS.map(t => <option key={t.value} value={t.value}>{t.icon} {t.label}</option>)}</select></div>
            <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>الإجراء</label><select className="select-dark" value={nf.action} onChange={e => setNf(f => ({ ...f, action: e.target.value }))}>{ACTIONS.map(a => <option key={a.value} value={a.value}>{a.icon} {a.label}</option>)}</select></div>
            <div style={{ display: "flex", gap: 9 }}>
              <button className="btn-p" style={{ flex: 1, justifyContent: "center" }} onClick={addFlow}><Check size={13} /> إنشاء</button>
              <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowModal(false)}>إلغاء</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── settings ──────────────────────────────────────────────
function SettingsPage({ subPage, settings, setSettings, setProducts, setTransactions }) {
  const [form, setForm] = useState({ ...settings });
  const [saved, setSaved] = useState(false);
  const save = () => { setSettings(form); setSaved(true); setTimeout(() => setSaved(false), 2200); };
  return (
    <div className="fade-in" style={{ padding: "22px 24px", maxWidth: 660 }}>
      <div style={{ marginBottom: 18 }}><h1 style={{ fontSize: 18, fontWeight: 700, color: C.textP }}>{subPage==="settings-company" ? "معلومات الشركة" : "العملة والضرائب"}</h1></div>
      <div style={{ background: C.card, border: `1px solid ${C.navyB}`, borderRadius: 14, padding: 22, marginBottom: 16 }}>
        {subPage==="settings-company" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[["companyName","اسم الشركة"],["companyAddress","العنوان"],["companyPhone","رقم الهاتف"]].map(([k,l]) => (
              <div key={k}><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>{l}</label><input className="input-dark" value={form[k]||""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} /></div>
            ))}
          </div>
        )}
        {subPage==="settings-currency" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>العملة</label>
              <select className="select-dark" value={form.currency} onChange={e => setForm(f => ({ ...f, currency: e.target.value }))}>
                {[["ر.س","ريال سعودي"],["د.إ","درهم إماراتي"],["د.ك","دينار كويتي"],["ج.م","جنيه مصري"],["$","دولار أمريكي"]].map(([v,l]) => <option key={v} value={v}>{l} ({v})</option>)}
              </select></div>
            <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>ضريبة القيمة المضافة %</label><input type="number" min="0" max="100" className="input-dark" value={form.vatPercent} onChange={e => setForm(f => ({ ...f, vatPercent: parseFloat(e.target.value)||0 }))} /></div>
            <div><label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textS, marginBottom: 5 }}>حد تنبيه المخزون المنخفض</label><input type="number" min="1" className="input-dark" value={form.lowStockThreshold} onChange={e => setForm(f => ({ ...f, lowStockThreshold: parseFloat(e.target.value)||1 }))} /></div>
          </div>
        )}
        <div style={{ marginTop: 20 }}>
          <button onClick={save} style={{ width: "100%", padding: "11px", borderRadius: 9, border: "none", cursor: "pointer", background: saved ? C.emerald : `linear-gradient(135deg,${C.accent},${C.purple})`, color: "white", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontFamily: "'IBM Plex Sans Arabic',sans-serif", transition: "all .2s" }}>
            {saved ? <><CheckCircle2 size={15} /> تم الحفظ!</> : <><Save size={14} /> حفظ الإعدادات</>}
          </button>
        </div>
      </div>
      <div style={{ background: "rgba(244,63,94,.05)", border: "1px solid rgba(244,63,94,.2)", borderRadius: 14, padding: 18 }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: C.rose, marginBottom: 8 }}>منطقة الخطر</h3>
        <p style={{ fontSize: 12, color: C.textM, marginBottom: 13 }}>إعادة تعيين جميع البيانات — لا يمكن التراجع</p>
        <button className="btn-d" style={{ width: "100%", justifyContent: "center" }} onClick={() => { if (window.confirm("هل أنت متأكد؟")) { setProducts(INITIAL_PRODUCTS); setTransactions([]); localStorage.clear(); } }}>
          <RefreshCw size={13} /> إعادة تعيين جميع البيانات
        </button>
      </div>
    </div>
  );
}

// ── theme picker ──────────────────────────────────────────
function ThemePicker({ currentId, onSelect, onClose }) {
  return (
    <div className="fade-in" style={{ position: "absolute", top: "calc(100% + 7px)", left: 0, width: 320, background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 14, boxShadow: "0 18px 54px rgba(0,0,0,.5)", zIndex: 50, overflow: "hidden" }}>
      <div style={{ padding: "12px 14px 10px", borderBottom: `1px solid ${C.navyB}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <Palette size={14} color={C.accent} />
          <span style={{ fontSize: 13, fontWeight: 700, color: C.textP }}>اختر الثيم</span>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.textM }}><X size={13} /></button>
      </div>
      <div style={{ padding: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
        {THEMES.map(t => (
          <button key={t.id} onClick={() => { onSelect(t); onClose(); }}
            style={{ background: t.navy, border: `2px solid ${currentId===t.id ? t.accent : t.navyB}`, borderRadius: 10, padding: "10px 12px", cursor: "pointer", textAlign: "right", transition: "all .14s", position: "relative", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
              <span style={{ fontSize: 14 }}>{t.emoji}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: t.textP }}>{t.name}</span>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {[t.accent, t.emerald, t.rose, t.amber].map((col, i) => (
                <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: col }} />
              ))}
            </div>
            {currentId===t.id && <div style={{ position: "absolute", top: 6, left: 6, width: 8, height: 8, borderRadius: "50%", background: t.accent }} />}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── APP ROOT ──────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage]   = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expanded, setExpanded]       = useState({ sales: true, inventory: true });
  const [notifOpen, setNotifOpen]     = useState(false);
  const [themeOpen, setThemeOpen]     = useState(false);
  const [themeId,   setThemeId]       = useState(_savedThemeId);

  const isMobile = useIsMobile();
  useEffect(() => { if (isMobile) setSidebarOpen(false); }, [isMobile]);

  const [products,     setProducts]     = useState(() => LS("paqueta_products",     INITIAL_PRODUCTS));
  const [transactions, setTransactions] = useState(() => LS("paqueta_transactions",  []));
  const [settings,     setSettings]     = useState(() => ({ ...INITIAL_SETTINGS, ...LS("paqueta_settings",{}) }));
  const [vendors,      setVendors]      = useState(() => LS("paqueta_vendors",       INITIAL_VENDORS));
  const [customers,    setCustomers]    = useState(() => LS("paqueta_customers",     INITIAL_CUSTOMERS));
  const [expenses,     setExpenses]     = useState(() => LS("paqueta_expenses",      INITIAL_EXPENSES));

  useEffect(() => { localStorage.setItem("paqueta_products",     JSON.stringify(products));    }, [products]);
  useEffect(() => { localStorage.setItem("paqueta_transactions",  JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem("paqueta_settings",     JSON.stringify(settings));    }, [settings]);
  useEffect(() => { localStorage.setItem("paqueta_vendors",      JSON.stringify(vendors));     }, [vendors]);
  useEffect(() => { localStorage.setItem("paqueta_customers",    JSON.stringify(customers));   }, [customers]);
  useEffect(() => { localStorage.setItem("paqueta_expenses",     JSON.stringify(expenses));    }, [expenses]);

  const handleThemeSelect = useCallback((theme) => {
    applyTheme(theme);
    localStorage.setItem("paqueta_theme", theme.id);
    setThemeId(theme.id);
  }, []);

  const lowStock = products.filter(p => p.stock <= settings.lowStockThreshold);

  const navigate = useCallback((page) => {
    setActivePage(page);
    const sec = NAV_SECTIONS.find(s => s.items.some(i => i.id === page));
    if (sec) setExpanded(p => ({ ...p, [sec.id]: true }));
    if (isMobile) setSidebarOpen(false);
    setNotifOpen(false);
    setThemeOpen(false);
  }, [isMobile]);

  const handleSaleComplete = useCallback((invoice) => {
    setProducts(prev => prev.map(p => {
      const d = (invoice.items||[]).filter(i => i.productId === p.id).reduce((s,i) => s + (i.stockDeduct||1) * i.qty, 0);
      return d > 0 ? { ...p, stock: parseFloat(Math.max(0, p.stock - d).toFixed(6)) } : p;
    }));
    setTransactions(prev => [{ ...invoice, type: "sale" }, ...prev]);
    if (invoice.isDebt && invoice.customer) {
      setCustomers(prev => {
        const ex = prev.find(c => c.name === invoice.customer);
        if (ex) return prev.map(c => c.name===invoice.customer ? { ...c, debt: parseFloat((c.debt+invoice.grandTotal).toFixed(2)) } : c);
        return [...prev, { id:uid(), name:invoice.customer, phone:"", city:"", debt:invoice.grandTotal }];
      });
    }
  }, []);

  const isPOS               = activePage === "sales-pos";
  const isPurchasesInbound  = activePage === "purchases-inbound";

  const renderContent = () => {
    if (activePage === "home")            return <Dashboard products={products} transactions={transactions} settings={settings} vendors={vendors} customers={customers} expenses={expenses} navigate={navigate} />;
    if (activePage === "sales-pos")       return <POSTerminal products={products} settings={settings} onSaleComplete={handleSaleComplete} />;
    if (activePage === "sales-invoices")  return <SalesInvoicesPage transactions={transactions} setTransactions={setTransactions} setProducts={setProducts} settings={settings} />;
    if (activePage === "sales-reports")   return <ProfitReportsPage transactions={transactions} settings={settings} />;
    if (activePage.startsWith("inventory"))   return <InventoryPage products={products} settings={settings} setProducts={setProducts} subPage={activePage} />;
    if (activePage.startsWith("purchases"))   return <PurchasesPage subPage={activePage} products={products} setProducts={setProducts} vendors={vendors} setVendors={setVendors} transactions={transactions} setTransactions={setTransactions} settings={settings} />;
    if (activePage.startsWith("accounting"))  return <AccountingPage subPage={activePage} transactions={transactions} expenses={expenses} setExpenses={setExpenses} customers={customers} setCustomers={setCustomers} settings={settings} />;
    if (activePage.startsWith("settings"))    return <SettingsPage subPage={activePage} settings={settings} setSettings={setSettings} setProducts={setProducts} setTransactions={setTransactions} />;
    if (activePage === "automation-flow")     return <AutomationPage />;
    return null;
  };

  const SW = sidebarOpen ? 230 : (isMobile ? 0 : 58);
  const curTheme = THEMES.find(t => t.id === themeId) || THEMES[0];

  return (
    <>
      <GlobalStyles _themeKey={themeId} />
      <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: C.navy }}>

        {isMobile && sidebarOpen && (
          <div onClick={() => setSidebarOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 19, backdropFilter: "blur(2px)" }} />
        )}

        {/* ── SIDEBAR ── */}
        <div style={{ width: SW, position: isMobile ? "fixed" : "relative", top: 0, right: 0, height: "100vh", background: C.navyL, borderLeft: `1px solid ${C.navyB}`, display: "flex", flexDirection: "column", flexShrink: 0, transition: "width .25s cubic-bezier(.4,0,.2,1)", overflow: "hidden", zIndex: 20 }}>
          <div style={{ height: 56, display: "flex", alignItems: "center", gap: 10, padding: sidebarOpen ? "0 16px" : "0", justifyContent: sidebarOpen ? "flex-start" : "center", borderBottom: `1px solid ${C.navyB}`, flexShrink: 0 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, flexShrink: 0, background: `linear-gradient(135deg,${C.accent},${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 3px 12px ${C.accentGlow}` }}>
              <Package size={16} color="white" />
            </div>
            {sidebarOpen && (
              <div style={{ overflow: "hidden" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: C.textP, whiteSpace: "nowrap" }}>{settings.companyName}</div>
                <div style={{ fontSize: 10, color: C.textM, whiteSpace: "nowrap" }}>ERP / POS</div>
              </div>
            )}
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: sidebarOpen ? "6px 8px" : "6px 0" }}>
            <div className="nav-item" onClick={() => { setActivePage("home"); if (isMobile) setSidebarOpen(false); }}
              style={{ display: "flex", alignItems: "center", gap: 9, padding: sidebarOpen ? "8px 10px" : "8px 0", borderRadius: 9, margin: "2px 0", justifyContent: sidebarOpen ? "flex-start" : "center", background: activePage==="home" ? C.accentGlow : "transparent", border: activePage==="home" ? `1px solid ${C.accent}30` : "1px solid transparent" }}>
              <Home size={16} color={activePage==="home" ? C.accentL : C.textS} />
              {sidebarOpen && <span style={{ fontSize: 12, fontWeight: activePage==="home" ? 600 : 500, color: activePage==="home" ? C.textP : C.textS, whiteSpace: "nowrap" }}>الرئيسية</span>}
            </div>

            {NAV_SECTIONS.map(sec => {
              const isExp    = expanded[sec.id];
              const isActive = sec.items.some(i => i.id === activePage);
              return (
                <div key={sec.id} style={{ margin: "3px 0" }}>
                  {sidebarOpen ? (
                    <div className="nav-item" onClick={() => setExpanded(p => ({ ...p, [sec.id]: !p[sec.id] }))}
                      style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 10px", borderRadius: 9, background: isActive ? `${sec.color}12` : "transparent", border: isActive ? `1px solid ${sec.color}28` : "1px solid transparent" }}>
                      <sec.icon size={15} color={isActive ? sec.color : C.textS} />
                      <span style={{ flex: 1, fontSize: 12, fontWeight: isActive ? 600 : 500, color: isActive ? C.textP : C.textS, whiteSpace: "nowrap" }}>{sec.label}</span>
                      <ChevronDown size={12} color={C.textM} style={{ transform: isExp ? "rotate(180deg)" : "none", transition: "transform .18s", flexShrink: 0 }} />
                    </div>
                  ) : (
                    <div className="nav-item sidebar-desktop" onClick={() => navigate(sec.items[0].id)}
                      style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "8px 0", borderRadius: 9, background: isActive ? `${sec.color}12` : "transparent" }}>
                      <sec.icon size={16} color={isActive ? sec.color : C.textS} />
                    </div>
                  )}
                  {sidebarOpen && isExp && (
                    <div style={{ paddingRight: 12, marginTop: 1 }}>
                      {sec.items.map(item => (
                        <div key={item.id} className="nav-item" onClick={() => navigate(item.id)}
                          style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", borderRadius: 7, margin: "1px 0", background: activePage===item.id ? C.navyM : "transparent" }}>
                          <item.icon size={13} color={activePage===item.id ? sec.color : C.textM} />
                          <span style={{ fontSize: 12, fontWeight: activePage===item.id ? 600 : 400, color: activePage===item.id ? C.textP : C.textS, whiteSpace: "nowrap" }}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* theme preview strip in sidebar */}
          {sidebarOpen && (
            <div style={{ padding: "10px 12px", borderTop: `1px solid ${C.navyB}`, flexShrink: 0 }}>
              <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                <span style={{ fontSize: 10, color: C.textM, fontWeight: 600 }}>الثيم:</span>
                <span style={{ fontSize: 11, color: C.textS }}>{curTheme.emoji} {curTheme.name}</span>
              </div>
            </div>
          )}
        </div>

        {/* ── MAIN COLUMN ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
          {!isPOS && (
            <div style={{ height: 56, background: C.navyL, borderBottom: `1px solid ${C.navyB}`, display: "flex", alignItems: "center", padding: "0 18px", gap: 11, flexShrink: 0, zIndex: 10 }}>
              <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 8, padding: "6px 8px", cursor: "pointer", display: "flex", alignItems: "center", flexShrink: 0 }}>
                <Menu size={15} color={C.textS} />
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 5, flex: 1 }}>
                <span style={{ fontSize: 11, color: C.textM }}>{NAV_SECTIONS.find(s => s.items.some(i => i.id===activePage))?.label || "الرئيسية"}</span>
                {activePage !== "home" && (
                  <><ChevronLeft size={10} color={C.textM} /><span style={{ fontSize: 12, fontWeight: 600, color: C.textS }}>{NAV_SECTIONS.flatMap(s => s.items).find(i => i.id===activePage)?.label || ""}</span></>
                )}
              </div>

              {/* ── theme button ── */}
              <div style={{ position: "relative" }}>
                <button onClick={() => { setThemeOpen(!themeOpen); setNotifOpen(false); }}
                  style={{ background: C.navyM, border: `1px solid ${C.accent}50`, borderRadius: 9, padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14 }}>{curTheme.emoji}</span>
                  <Palette size={13} color={C.accent} />
                </button>
                {themeOpen && (
                  <ThemePicker currentId={themeId} onSelect={handleThemeSelect} onClose={() => setThemeOpen(false)} />
                )}
              </div>

              {/* ── notifications ── */}
              <div style={{ position: "relative" }}>
                <button onClick={() => { setNotifOpen(!notifOpen); setThemeOpen(false); }} style={{ background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 9, padding: "7px 9px", cursor: "pointer", display: "flex", alignItems: "center", position: "relative" }}>
                  <Bell size={15} color={C.textS} />
                  {lowStock.length > 0 && <span style={{ position: "absolute", top: 4, left: 4, width: 7, height: 7, borderRadius: "50%", background: C.rose, border: `2px solid ${C.navyL}` }} />}
                </button>
                {notifOpen && (
                  <div className="fade-in" style={{ position: "absolute", top: "calc(100% + 7px)", left: 0, width: 260, background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 13, boxShadow: "0 14px 44px rgba(0,0,0,.4)", zIndex: 50, overflow: "hidden" }}>
                    <div style={{ padding: "11px 15px", borderBottom: `1px solid ${C.navyB}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: C.textP }}>التنبيهات</span>
                      <button onClick={() => setNotifOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: C.textM }}><X size={12} /></button>
                    </div>
                    <div style={{ maxHeight: 220, overflowY: "auto" }}>
                      {lowStock.length === 0
                        ? <div style={{ padding: 18, textAlign: "center", color: C.textM, fontSize: 12 }}>لا توجد تنبيهات</div>
                        : lowStock.map(p => (
                          <div key={p.id} style={{ padding: "9px 15px", borderBottom: `1px solid ${C.navyB}`, display: "flex", alignItems: "center", gap: 9 }}>
                            <AlertTriangle size={13} color={C.amber} />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 12, fontWeight: 600, color: C.textP }}>{p.name}</div>
                              <div style={{ fontSize: 10, color: C.amber }}>متبقي: {parseFloat(p.stock).toFixed(3)} {p.unit}</div>
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div style={{ flex: 1, overflowY: isPOS || isPurchasesInbound ? "hidden" : "auto", overflowX: "hidden", display: "flex", flexDirection: "column" }}>
            {renderContent()}
          </div>
        </div>
      </div>
    </>
  );
}
