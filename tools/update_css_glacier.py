# -*- coding: utf-8 -*-
import io

PATH = r"E:\python\iceland-winter\assets\styles.css"

CSS = u'''
/* ---------- glacier tours comparison (Dec 2026) ---------- */
.reality-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:8px}
.reality-card{border:1px solid var(--line);border-radius:12px;background:rgba(255,255,255,.02);padding:14px 15px}
.reality-card b{display:block;font-size:.86rem;color:#fff;margin-bottom:6px}
.reality-card p{margin:0;font-size:.78rem;line-height:1.6;color:var(--dim)}
table.gl-table td .gl-op{display:block;font-size:.68rem;color:var(--dim-2);margin-top:3px;letter-spacing:.02em}
table.gl-table td{vertical-align:top}
.gl-type{display:inline-block;font-size:.62rem;text-transform:uppercase;letter-spacing:.08em;padding:3px 8px;border-radius:999px;
  border:1px solid var(--line-2);color:#cfe9ff;white-space:nowrap}
.gl-type.t-cave{color:#8fd9ff;border-color:rgba(90,200,250,.45);background:rgba(90,200,250,.08)}
.gl-type.t-hike{color:#b6e07f;border-color:rgba(182,224,127,.4);background:rgba(182,224,127,.07)}
.gl-type.t-climb{color:#ff8fa3;border-color:rgba(255,107,138,.45);background:rgba(255,107,138,.08)}
.gl-type.t-cavehike{color:#37e0c1;border-color:rgba(55,224,193,.45);background:rgba(55,224,193,.08)}
.gl-type.t-snow{color:#ffb45c;border-color:rgba(255,180,92,.45);background:rgba(255,180,92,.08)}
.gl-lvl{color:#ffb45c;letter-spacing:.06em;white-space:nowrap}
.gl-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.gl-card{border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:18px;display:flex;flex-direction:column;gap:9px;transition:.2s}
.gl-card:hover{border-color:var(--line-2);background:var(--panel-2);transform:translateY(-2px)}
.gl-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.gl-drive{font-size:.66rem;color:var(--dim-2);font-family:"JetBrains Mono",monospace}
.gl-card h3{margin:2px 0 0;font-size:1.06rem;color:#fff}
.gl-sub{margin:0;font-size:.72rem;color:var(--mint,#37e0c1)}
.gl-desc{margin:.2rem 0 0;font-size:.85rem;line-height:1.7;color:var(--dim)}
.gl-ext{margin:0;font-size:.8rem;line-height:1.65;color:#ffd9a8;background:rgba(255,180,92,.06);
  border-inline-start:2px solid rgba(255,180,92,.5);padding:8px 10px;border-radius:8px}
.gl-ext span{display:block;font-size:.64rem;letter-spacing:.1em;text-transform:uppercase;color:#ffb45c;margin-bottom:4px}
.gl-fit{margin:0;font-size:.78rem;line-height:1.6;color:var(--dim-2)}
.gl-meta{display:flex;flex-wrap:wrap;gap:10px;margin-top:auto;padding-top:10px;border-top:1px solid var(--line);font-size:.7rem;color:var(--dim-2)}
.gl-meta b{color:#fff;font-weight:600}
.gl-card .btn{align-self:flex-start}
.plan-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.plan-card{border:1px solid var(--line-2);border-radius:14px;background:linear-gradient(180deg,rgba(55,224,193,.05),transparent);padding:18px}
.plan-day{margin:0 0 6px;font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;color:#37e0c1}
.plan-window{margin:0 0 10px;font-size:.82rem;color:var(--dim)}
.plan-card h3{margin:0 0 8px;font-size:1.1rem;color:#fff}
.plan-card p{font-size:.86rem;line-height:1.7;color:var(--dim)}
.plan-alt{margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-size:.8rem;color:var(--dim-2)}
.gl-notes li{margin-bottom:10px;font-size:.85rem;line-height:1.7;color:var(--dim)}
.gl-sources li{margin-bottom:6px;font-size:.8rem}
.gl-sources a{color:#8fd9ff}
@media(max-width:980px){.reality-grid{grid-template-columns:1fr 1fr}.gl-cards{grid-template-columns:1fr}.plan-grid{grid-template-columns:1fr}}
@media(max-width:600px){.reality-grid{grid-template-columns:1fr}}
'''

s = io.open(PATH, encoding="utf-8").read()
if ".gl-cards" not in s:
    io.open(PATH, "w", encoding="utf-8", newline="\n").write(s + CSS)
    print("css appended")
else:
    print("already present")
