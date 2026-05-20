export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

  * { font-family: 'Plus Jakarta Sans', sans-serif; }

  html { scroll-behavior: smooth; }

  .glass-nav { background: rgba(10,15,30,0.82); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); }

  .glass-card { background: rgba(255,255,255,0.03); backdrop-filter: blur(16px); }

  .btn-gold { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #0a0f1e; font-weight: 700; transition: all 0.3s ease; }

  .btn-gold:hover { background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); transform: translateY(-2px); box-shadow: 0 12px 30px rgba(245,158,11,0.35); }

  .btn-outline { border: 1.5px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); backdrop-filter: blur(12px); transition: all 0.3s ease; }

  .btn-outline:hover { border-color: rgba(245,158,11,0.5); background: rgba(245,158,11,0.08); }

  .tag { background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.3); color: #fbbf24; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; padding: 5px 14px; border-radius: 999px; display: inline-block; margin-bottom: 20px; }

  .glow-gold { text-shadow: 0 0 60px rgba(251,191,36,0.35); }

  .divider { background: linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent); height: 1px; }

  .stat-box { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); }

  .card-hover { transition: transform 0.4s cubic-bezier(0.175,0.885,0.32,1.275), box-shadow 0.4s ease; }

  .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }

  .nav-btn { font-size: 0.82rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(255,255,255,0.65); transition: color 0.2s; cursor: pointer; background: none; border: none; padding: 0; }

  .nav-btn:hover { color: #fbbf24; }

  .line-gold { width: 44px; height: 3px; background: linear-gradient(90deg, #f59e0b, #fcd34d); border-radius: 2px; margin: 14px auto; }

  .avatar-ring { box-shadow: 0 0 0 3px rgba(245,158,11,0.4); }

  .quote-mark { color: rgba(245,158,11,0.12); font-size: 5rem; line-height: 1; font-family: Georgia, serif; position: absolute; top: 8px; left: 16px; }

  .cta-overlay { background: linear-gradient(110deg, rgba(10,15,30,0.95) 0%, rgba(10,20,45,0.85) 40%, rgba(10,15,30,0.6) 100%); }

  .scroll-line { animation: scrollAnim 1.6s ease-in-out infinite; }

  @keyframes scrollAnim { 0%,100% { transform: scaleY(0.3); opacity:0.4; } 50% { transform: scaleY(1); opacity:1; } }

  .step-num { font-size: 5rem; font-weight: 900; line-height: 1; background: linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.04)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

  .step-dot { width: 40px; height: 40px; border-radius: 50%; border: 2px solid rgba(245,158,11,0.5); background: rgba(245,158,11,0.08); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-weight: 800; color: #fbbf24; font-size: 0.85rem; }

  .hero-badge { background: rgba(10,15,30,0.7); border: 1px solid rgba(245,158,11,0.2); backdrop-filter: blur(12px); border-radius: 999px; padding: 8px 20px; display: inline-flex; align-items: center; gap: 8px; font-size: 0.8rem; color: rgba(255,255,255,0.7); margin-bottom: 24px; }

  .hero-vignette { background: linear-gradient(90deg, rgba(5,8,15,0.96) 0%, rgba(5,8,15,0.75) 38%, rgba(5,8,15,0.15) 72%, transparent 100%); }

  .hero-bottom-fade { background: linear-gradient(to top, #0a0f1e 0%, transparent 100%); }
  
  .section-offset { scroll-margin-top: 80px; }
`;