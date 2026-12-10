# -*- coding: utf-8 -*-
import io

PATH = r"E:\python\iceland-winter\assets\styles.css"

CSS = u'''
/* ---------- booked nights / backups (Dec 2026 hotel update) ---------- */
.book-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.book-card{border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:16px 18px;display:flex;flex-direction:column;gap:8px;position:relative;transition:.2s}
.book-card:hover{border-color:var(--line-2);background:var(--panel-2);transform:translateY(-2px)}
.book-card.tbc{border-style:dashed}
.book-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.book-date{display:flex;align-items:baseline;gap:6px;font-family:"JetBrains Mono",monospace;font-size:.72rem;color:var(--dim-2)}
.book-date b{color:#f2d16b;font-size:.86rem}
.book-night{font-size:.64rem;text-transform:uppercase;letter-spacing:.12em;color:var(--dim-2)}
.book-hotel{margin:0;font-size:1.02rem;color:#fff;line-height:1.25}
.book-area{margin:0;font-size:.74rem;color:var(--mint,#37e0c1);letter-spacing:.01em}
.book-note{margin:.15rem 0 .2rem;font-size:.83rem;line-height:1.65;color:var(--dim)}
.book-foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:8px;border-top:1px solid var(--line)}
.book-badge{font-size:.62rem;text-transform:uppercase;letter-spacing:.1em;padding:3px 8px;border-radius:999px;border:1px solid transparent}
.book-badge.ok{color:#0b1a14;background:#37e0c1;font-weight:700}
.book-badge.tbc{color:#ffb45c;border-color:rgba(255,180,92,.5);border-style:dashed}
.book-badge.rep{color:var(--dim-2);border-color:var(--line-2)}
.book-foot .btn{margin-inline-start:auto}
.backup-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.backup-card{border:1px solid var(--line);border-radius:12px;background:rgba(255,255,255,.02);padding:14px;display:flex;flex-direction:column;gap:6px}
.backup-top{display:flex;flex-direction:column;gap:2px}
.backup-top b{font-size:.9rem;color:#fff}
.backup-town{font-size:.68rem;text-transform:uppercase;letter-spacing:.1em;color:var(--dim-2)}
.backup-night{font-family:"JetBrains Mono",monospace;font-size:.7rem;color:#f2d16b}
.backup-card p{margin:0;font-size:.78rem;line-height:1.6;color:var(--dim)}
.backup-card .btn{margin-top:auto;align-self:flex-start}
@media(max-width:980px){.book-grid{grid-template-columns:1fr}.backup-grid{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.backup-grid{grid-template-columns:1fr}}
'''

s = io.open(PATH, encoding="utf-8").read()
if ".book-grid" not in s:
    io.open(PATH, "w", encoding="utf-8", newline="\n").write(s + CSS)
    print("css appended, %d -> %d" % (len(s), len(s) + len(CSS)))
else:
    print("already present")
