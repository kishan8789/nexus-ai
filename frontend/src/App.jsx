import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { 
  Users, Activity, TrendingUp, Search, PlusCircle, 
  Target, LogOut, LayoutDashboard,
  Bell, Calendar, ArrowUpRight, Zap, Globe, ShieldCheck,
  Filter, Download, MoreHorizontal, Sparkles, Rocket, Cpu,
  Terminal, Database, ArrowRight
} from "lucide-react";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [customers, setCustomers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [customerForm, setCustomerForm] = useState({ name: "", email: "", visits: "", purchases: "" });

  useEffect(() => { fetchDashboardData(); }, []);

  const fetchDashboardData = async () => {
    try {
      const [custRes, anaRes] = await Promise.all([API.get("/customers"), API.get("/analytics")]);
      setCustomers(custRes.data || []);
      setAnalytics(anaRes.data || null);
    } catch (error) { console.error("Data Fetch Error:", error); }
  };

  const renderTabContent = () => {
    if (activeTab === "overview") {
      return (
        <div className="tab-fade-in">
          {/* KPI RIBBON */}
          <section className="stats-grid">
            <div className="premium-card kpi-card">
              <div className="kpi-header">
                <div className="kpi-icon-box purple"><Users size={20}/></div>
                <span className="trend-label positive">+12% <ArrowUpRight size={14}/></span>
              </div>
              <div className="kpi-body">
                <p>Total Leads</p>
                <h3>{customers.length}</h3>
              </div>
            </div>

            <div className="premium-card kpi-card">
              <div className="kpi-header">
                <div className="kpi-icon-box green"><Activity size={20}/></div>
                <span className="trend-label stable">Live Sync</span>
              </div>
              <div className="kpi-body">
                <p>AI Efficiency</p>
                <h3>{((customers.reduce((a,b)=>a+b.engagementScore,0))/(customers.length || 1)).toFixed(1)}%</h3>
              </div>
            </div>

            <div className="premium-card kpi-card">
              <div className="kpi-header">
                <div className="kpi-icon-box gold"><TrendingUp size={20}/></div>
                <span className="trend-label forecasted">Forecast</span>
              </div>
              <div className="kpi-body">
                <p>Est. Revenue</p>
                <h3>${(customers.filter(c=>c.stage==="Purchase").length * 499).toLocaleString()}</h3>
              </div>
            </div>
          </section>

          {/* MAIN VISUALS */}
          <div className="dashboard-grid-layout">
            <div className="visual-panel">
              <div className="premium-card chart-container">
                <div className="card-title-bar">
                  <div className="title-text"><Sparkles size={16}/> <span>Neural Engagement Matrix</span></div>
                  <div className="title-actions"><Filter size={14}/> <Download size={14}/></div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={customers.slice(0, 15)}>
                    <defs>
                      <linearGradient id="colorEng" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
                    <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}} />
                    <Area type="monotone" dataKey="engagementScore" stroke="#6366f1" strokeWidth={3} fill="url(#colorEng)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="premium-card form-container">
                <div className="card-title-bar"><PlusCircle size={18}/> <h3>Manual Node Injector</h3></div>
                <form className="modern-form" onSubmit={async (e) => { e.preventDefault(); await API.post("/customers", customerForm); setCustomerForm({name:"", email:"", visits:"", purchases:""}); fetchDashboardData(); }}>
                  <div className="input-group">
                    <input type="text" placeholder="Identity Name" value={customerForm.name} onChange={e => setCustomerForm({...customerForm, name: e.target.value})} required />
                    <input type="email" placeholder="Access Email" value={customerForm.email} onChange={e => setCustomerForm({...customerForm, email: e.target.value})} required />
                  </div>
                  <div className="input-group">
                    <input type="number" placeholder="Visits" value={customerForm.visits} onChange={e => setCustomerForm({...customerForm, visits: e.target.value})} />
                    <input type="number" placeholder="Sales" value={customerForm.purchases} onChange={e => setCustomerForm({...customerForm, purchases: e.target.value})} />
                    <button type="submit" className="primary-btn-premium">Inject Node <ArrowRight size={16}/></button>
                  </div>
                </form>
              </div>
            </div>

            {/* LIVE FEED */}
            <div className="premium-card feed-panel">
               <div className="feed-header-pro"><Terminal size={16}/> <span>Live System Feed</span> <div className="pulse-dot"></div></div>
               <div className="feed-items">
                 {customers.slice(0, 7).map((c, i) => (
                   <div key={i} className="feed-item-pro">
                     <div className="feed-bullet"></div>
                     <div className="feed-info">
                        <p><strong>{c.name}</strong> ➔ <span className={`stage-badge ${c.stage.toLowerCase()}`}>{c.stage}</span></p>
                        <small>{i + 1}m ago • Node Sync</small>
                     </div>
                   </div>
                 ))}
               </div>
               <div className="ai-status-box">
                  <Database size={16} color="#6366f1"/> <p>AI: Data clusters finalized.</p>
               </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "audience") {
      return (
        <div className="tab-fade-in premium-card table-section-pro">
          <div className="table-header-pro">
            <div><h2>Neural Audience Intelligence</h2><p>Real-time node matrix monitoring</p></div>
            <div className="search-box-premium">
              <Search size={16} color="#94a3b8"/>
              <input type="text" placeholder="Query identity..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="table-wrapper">
             <table className="pro-table">
               <thead><tr><th>Node Identity</th><th>Health</th><th>Sync Score</th><th>Lifecycle</th><th>Action</th></tr></thead>
               <tbody>
                 {customers.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map(c => (
                   <tr key={c._id}>
                     <td><div className="node-cell"><div className="node-avatar">{c.name.charAt(0)}</div><div><strong>{c.name}</strong><span>{c.email}</span></div></div></td>
                     <td><div className={`status-pill ${c.engagementScore > 50 ? 'active' : 'idle'}`}>{c.engagementScore > 50 ? 'Stable' : 'Unstable'}</div></td>
                     <td><div className="progress-mini-wrapper"><span>{c.engagementScore}%</span><div className="p-bar-bg"><div className="p-bar-fill" style={{width: `${c.engagementScore}%`}}></div></div></div></td>
                     <td><span className={`tag-v3 ${c.stage.toLowerCase()}`}>{c.stage}</span></td>
                     <td><button className="icon-btn-v3"><MoreHorizontal size={18} /></button></td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>
      );
    }

    if (activeTab === "campaigns") {
        return (
          <div className="tab-fade-in premium-card hero-section-pro">
            <div className="hero-content-pro">
               <div className="hero-visual"><Rocket size={60} color="#6366f1" className="rocket-float"/><div className="orbit"></div></div>
               <h2>AI Campaign Orchestrator</h2>
               <p>Autonomous sequences ready for global deployment.</p>
               <button className="primary-btn-premium lg"><Zap size={18}/> Initiate Sequence</button>
            </div>
          </div>
        );
      }
  };

  return (
    <div className="app-shell-premium">
      <aside className="sidebar-premium">
        <div className="brand-premium"><div className="logo-icon"><Zap size={20} fill="#fff"/></div> <span>NEXUS AI</span></div>
        <nav className="nav-list-premium">
          <button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}><LayoutDashboard size={18}/> Overview</button>
          <button className={activeTab === "audience" ? "active" : ""} onClick={() => setActiveTab("audience")}><Users size={18}/> Node Matrix</button>
          <button className={activeTab === "campaigns" ? "active" : ""} onClick={() => setActiveTab("campaigns")}><Globe size={18}/> Deployments</button>
          <div className="nav-label">System</div>
          <button className="disabled"><ShieldCheck size={18}/> Security</button>
          <button className="disabled"><Cpu size={18}/> Config</button>
        </nav>
        <div className="sidebar-footer">
            <div className="user-pill-pro"><div className="u-avatar">K</div><div><strong>Root Admin</strong><small>Online</small></div></div>
        </div>
      </aside>

      <main className="main-content-premium">
        <header className="header-premium">
          <div className="header-left">
            <div className="live-status">LIVE SYSTEM</div>
            <h1>{activeTab.toUpperCase()} <span className="h-sub">/ Matrix Monitor</span></h1>
          </div>
          <div className="header-right">
             <div className="calendar-pill"><Calendar size={14}/> {new Date().toDateString()}</div>
             <button className="bell-btn-premium"><Bell size={20}/><span className="count">3</span></button>
          </div>
        </header>

        <div className="scroll-area">
            {renderTabContent()}
        </div>
      </main>
    </div>
  );
}

export default App;