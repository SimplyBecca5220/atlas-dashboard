import React, { useState } from 'react';
import { Shield, Brain, Activity, Zap, TrendingUp, DollarSign, Wallet, CheckCircle2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const mockAllocation = [
  { name: 'SOL', value: 35, color: '#9945FF' },
  { name: 'USDC', value: 40, color: '#2775CA' },
  { name: 'JitoSOL', value: 25, color: '#14F195' },
];

const App = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  
  // Simulated Wallet State
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectWallet = () => {
    setIsConnecting(true);
    setTimeout(() => {
      const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
      let mockAddr = '';
      for(let i=0; i<44; i++) mockAddr += chars.charAt(Math.floor(Math.random() * chars.length));
      setPublicKey(mockAddr);
      setIsConnecting(false);
    }, 800);
  };

  const handleDisconnectWallet = () => {
    setPublicKey(null);
  };

  const runSimulation = () => {
    setIsRunning(true);
    setLogs([]);
    
    const steps = [
      "Initializing Atlas Swarm...",
      "[INFO] Connecting to Solana Mainnet-beta...",
      publicKey ? `[INFO] Connected Wallet: ${publicKey.slice(0,4)}...${publicKey.slice(-4)}` : "[INFO] Proceeding without connected wallet...",
      "[ATLAS-ANCHOR-CORE] Analyzing yields: JitoSOL APY steady at 7.2%, high TVL stability.",
      "[ATLAS-ANCHOR-CORE] Proposal: 40% JitoSOL, 20% USDC for wealth preservation.",
      "[ATLAS-VORTEX-CORE] Analyzing momentum: SOL/USDC RSI at 42, massive volume spike detected.",
      "[ATLAS-VORTEX-CORE] Proposal: Allocate 40% to SOL for a 48-hour long swing trade.",
      "[ATLAS-RISK-GUARD] Reviewing Dual-Core strategy. Volatile exposure is 80% (40% SOL + 40% JitoSOL).",
      "[ATLAS-RISK-GUARD] Rejecting proposal. Adjusting to max 60% volatile threshold.",
      "[ATLAS-RISK-GUARD] Finalizing: 35% SOL, 25% JitoSOL, 40% USDC.",
      "🚀 Initiating Frenzy Mode for Atlas Portfolio Swarm [ATLASPORT]...",
      "Successfully activated Frenzy Mode bonding curve for $ATLASPORT using SOL base!",
      "Marketplace Sync Complete: Token deployed and viewable on swarms.world/marketplace"
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setLogs(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 800);
  };

  return (
    <div className="dashboard-container">
      <div className="header">
        <div className="header-title">
          <Brain size={32} color="#8b5cf6" />
          <h1>Atlas Portfolio Swarm</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="badge">
            <span className="animate-pulse">●</span> Live Monitoring
          </div>
          {publicKey ? (
            <button className="btn" onClick={handleDisconnectWallet} style={{ backgroundColor: '#1a1d2d', border: '1px solid rgba(255,255,255,0.1)', height: '36px', padding: '0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
              <Wallet size={16} color="#14F195" /> {publicKey.slice(0,4)}...{publicKey.slice(-4)}
            </button>
          ) : (
            <button className="btn" onClick={handleConnectWallet} disabled={isConnecting} style={{ backgroundColor: '#512da8', color: 'white', border: 'none', height: '36px', padding: '0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', borderRadius: '0.25rem', fontWeight: 600, fontSize: '0.875rem' }}>
              {isConnecting ? 'Connecting...' : 'Select Wallet'}
            </button>
          )}
        </div>
      </div>

      <div className="grid">
        {/* Top Stats */}
        <div className="col-span-3 panel">
          <div className="panel-title"><TrendingUp size={20} /> Market State</div>
          <div className="stat-value text-success">Extreme Greed</div>
          <div className="stat-label">Fear & Greed Index: 78</div>
        </div>
        
        <div className="col-span-3 panel">
          <div className="panel-title"><Activity size={20} /> Network Status</div>
          <div className="stat-value">Optimal</div>
          <div className="stat-label">Solana TPS: 3,241</div>
        </div>

        <div className="col-span-6 panel flex-between">
          <div>
            <div className="panel-title"><Zap size={20} /> Swarm Engine</div>
            <div className="stat-label">Status: {isRunning ? 'Processing...' : 'Idle'}</div>
          </div>
          <button className="btn" onClick={runSimulation} disabled={isRunning}>
            {isRunning ? <span className="animate-pulse">Simulating...</span> : 'Run Swarm Simulation'}
          </button>
        </div>

        {/* Main Content */}
        <div className="col-span-8 panel">
          <div className="panel-title"><Shield size={20} /> Risk-Gated Portfolio Allocation</div>
          
          <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
            <div style={{ width: '300px', height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {mockAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(255,255,255,0.1)" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1d2d', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <ul className="token-list">
                {mockAllocation.map((token) => (
                  <li className="token-item" key={token.name}>
                    <div className="token-info">
                      <div className={`token-icon ${token.name.toLowerCase()}-icon`}>
                        {token.name === 'USDC' ? <DollarSign size={20} /> : <Wallet size={20} />}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{token.name}</div>
                        <div className="stat-label">{token.value}% Allocation</div>
                      </div>
                    </div>
                    <div style={{ width: '40%' }}>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${token.value}%`, backgroundColor: token.color }}></div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-span-4 panel">
          <div className="panel-title"><Activity size={20} /> Swarm Execution Logs</div>
          <div className="log-container">
            {logs.map((log, i) => {
              let colorClass = '';
              if (log.includes('ATLAS-RISK-GUARD')) colorClass = 'warn';
              if (log.includes('ATLAS-ANCHOR-CORE')) colorClass = 'info';
              if (log.includes('ATLAS-VORTEX-CORE')) colorClass = 'success';
              if (log.includes('Rejecting')) colorClass = 'error';
              
              return (
                <div key={i} className={`log-line ${colorClass}`}>
                  &gt; {log}
                </div>
              );
            })}
            {isRunning && <div className="log-line animate-pulse">_</div>}
            {logs.length === 0 && !isRunning && <div className="log-line" style={{ color: 'rgba(255,255,255,0.3)' }}>Waiting to start simulation...</div>}
          </div>
          
          {logs.length > 0 && !isRunning && (
            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(16,185,129,0.1)', borderRadius: '0.5rem', border: '1px solid #10b981' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', fontWeight: 600, marginBottom: '0.5rem' }}>
                <CheckCircle2 size={18} /> Deployment Successful
              </div>
              <div className="stat-label">
                Frenzy Mode active. Token is live at swarms.world/marketplace
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
