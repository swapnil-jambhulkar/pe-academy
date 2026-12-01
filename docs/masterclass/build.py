#!/usr/bin/env python3
"""Build self-contained HTML decks and script PDFs for the PE masterclass."""

from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parent
SLIDES = ROOT / "slides"
PDFS = ROOT / "pdf"
SCRIPTS = ROOT / "scripts"
FONT = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"
FONT_B = "/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf"

SLIDES.mkdir(exist_ok=True)
PDFS.mkdir(exist_ok=True)


def esc(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def cards_html(items, focus=True):
    bits = []
    for item in items:
        attr = " data-beat data-focus" if focus else " data-beat"
        bits.append(
            f'<article class="card"{attr}><div class="n">{esc(item["n"])}</div>'
            f'<h3>{esc(item["h"])}</h3><p>{esc(item["p"])}</p></article>'
        )
    return "\n".join(bits)


def slide_body(slide):
    kind = slide["kind"]
    title = f'<h2 data-beat>{esc(slide["title"])}</h2>' if slide.get("title") and kind != "title" else ""
    if kind == "title":
        return f"""
        <div data-beat class="lockup"><div class="name">Norland Academy</div><div class="rule"></div><div class="by">By Stator Capital</div></div>
        <p class="kicker" data-beat>{esc(slide.get("kicker",""))}</p>
        <h1 data-beat>{esc(slide["title"])}</h1>
        <p class="sub" data-beat>{esc(slide.get("sub",""))}</p>
        <div class="person" data-beat><strong>Swapnil Jambhulkar</strong><span>Managing Partner, Stator Capital</span></div>
        """
    if kind == "chapter":
        ghost = f'<div class="ghost">{esc(slide.get("ghost",""))}</div>' if slide.get("ghost") else ""
        return f"""{ghost}
        <p class="kicker" data-beat>{esc(slide.get("kicker",""))}</p>
        <h1 data-beat>{esc(slide["title"])}</h1>
        <p class="sub" data-beat>{esc(slide.get("sub",""))}</p>
        """
    if kind == "rows":
        rows = "\n".join(
            f'<div class="row" data-beat><span class="t">{esc(a)}</span><span>{esc(b)}</span><span class="m">{esc(c)}</span></div>'
            for a, b, c in slide["rows"]
        )
        return f'<p class="kicker">{esc(slide.get("kicker",""))}</p>{title}<div class="rows">{rows}</div>'
    if kind == "cards":
        cls = "cards4" if len(slide["cards"]) == 4 else "cards"
        return f'<p class="kicker">{esc(slide.get("kicker",""))}</p>{title}<div class="{cls}">{cards_html(slide["cards"])}</div>'
    if kind == "quote":
        return f'<p class="kicker" data-beat>{esc(slide.get("kicker",""))}</p><p class="quote" data-beat>{esc(slide["title"])}</p><p class="sub" data-beat>{esc(slide.get("sub",""))}</p>'
    if kind == "prompt":
        return f'<p class="kicker" data-beat>{esc(slide.get("kicker",""))}</p>{title}<div class="prompt" data-beat>{esc(slide["prompt"])}<span class="caret"></span></div><p class="sub" data-beat>{esc(slide.get("sub",""))}</p>'
    if kind == "table":
        heads = "".join(f"<th>{esc(h)}</th>" for h in slide["headers"])
        body = "\n".join(
            "<tr data-beat>" + "".join(f"<td>{esc(c)}</td>" for c in row) + "</tr>" for row in slide["rows"]
        )
        kill = slide.get("kill")
        if kill:
            body = "\n".join(
                "<tr data-beat>"
                + "".join(
                    f'<td class="kill">{esc(c)}</td>' if i == kill else f"<td>{esc(c)}</td>"
                    for i, c in enumerate(row)
                )
                + "</tr>"
                for row in slide["rows"]
            )
        return f'<p class="kicker">{esc(slide.get("kicker",""))}</p>{title}<table><thead data-beat><tr>{heads}</tr></thead><tbody>{body}</tbody></table>'
    if kind == "stack":
        layers = "\n".join(
            f'<div class="layer" data-beat><b>{esc(a)}</b><span>{esc(b)}</span></div>' for a, b in slide["layers"]
        )
        return f'<p class="kicker">{esc(slide.get("kicker",""))}</p>{title}<div class="stack">{layers}</div>'
    if kind == "meter":
        return f"""<p class="kicker" data-beat>{esc(slide.get("kicker",""))}</p>{title}
        <div class="meter" data-beat><div class="track"><i></i></div>
        <div class="scale"><span>£5 million</span><span>Enterprise value</span><span>£30 million</span></div></div>
        <div class="cards">{cards_html(slide["cards"], focus=False)}</div>"""
    if kind == "sheet":
        cells = "\n".join(
            f'<div class="cell" data-beat><div class="h">{esc(a)}</div><p>{esc(b)}</p></div>' for a, b in slide["cells"]
        )
        return f'<p class="kicker">{esc(slide.get("kicker",""))}</p>{title}<div class="sheet">{cells}</div>'
    if kind == "two":
        return f'<p class="kicker">{esc(slide.get("kicker",""))}</p>{title}<div class="two">{cards_html(slide["cards"], focus=False)}</div>'
    raise ValueError(kind)


CSS = r"""
:root{--gold:#b8860b;--serif:"Iowan Old Style",Palatino,Georgia,serif;--sans:Inter,"Helvetica Neue",Arial,sans-serif;--mono:ui-monospace,Menlo,Consolas,monospace}
*{box-sizing:border-box}html,body{margin:0;height:100%;background:#070707}
body{font-family:var(--sans);display:grid;place-items:center;overflow:hidden;color:#111}
.stage{width:min(100vw,calc(100vh*16/9));height:min(100vh,calc(100vw*9/16));position:relative;overflow:hidden;background:#fff;box-shadow:0 0 0 1px #222}
.slide{display:none;position:absolute;inset:0;padding:4.2% 5.2% 4.6%;flex-direction:column;background:#fff}
.slide.on{display:flex}.slide.dark{background:#000;color:#fff}.slide.paper{background:#f4f4f4}
.slide.dark::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:72px 72px;mask-image:linear-gradient(#000,transparent 78%);pointer-events:none}
.top,.foot{position:relative;z-index:1;display:flex;justify-content:space-between;font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#666}
.dark .top,.dark .foot{color:rgba(255,255,255,.5)}.foot{margin-top:auto;padding-top:1.4vh}
.kicker{position:relative;z-index:1;margin:0 0 1.1vh;font-family:var(--mono);font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
h1,h2{position:relative;z-index:1;margin:0;font-family:var(--serif);font-weight:500;letter-spacing:-.03em;line-height:1.02}
h1{font-size:clamp(40px,4.6vw,76px);max-width:16ch}h2{font-size:clamp(30px,3.1vw,50px);max-width:20ch}
.sub{position:relative;z-index:1;margin:1.4vh 0 0;max-width:40ch;font-size:clamp(16px,1.25vw,21px);line-height:1.4;color:#444}
.dark .sub{color:rgba(255,255,255,.72)}
.ghost{position:absolute;right:4%;top:6%;font-family:var(--serif);font-size:18vw;line-height:.8;color:rgba(255,255,255,.05);pointer-events:none}
[data-beat]{opacity:0;transform:translateY(16px)}
.slide.on [data-beat].show{opacity:1;transform:none;transition:.5s ease}
.lockup .name{letter-spacing:.22em;text-transform:uppercase;font-weight:600;font-size:13px}
.lockup .rule{height:1px;width:0;background:rgba(255,255,255,.45);margin:10px 0}
.show .rule{width:160px;transition:width .8s ease}
.lockup .by{font-size:12px;color:rgba(255,255,255,.65)}
.person{margin-top:auto;position:relative;z-index:1}.person span{display:block;margin-top:4px;color:rgba(255,255,255,.62)}
.rows,.cards,.cards4,.two,.stack,.sheet,.meter,table{position:relative;z-index:1}
.rows{margin-top:1.6vh}.row{display:grid;grid-template-columns:88px 1fr auto;gap:14px;padding:11px 0;border-bottom:1px solid #e4e4e4;font-size:clamp(17px,1.4vw,22px)}
.row .t,.row .m{font-family:var(--mono);font-size:13px;color:#666}
.cards,.cards4,.two{display:grid;gap:12px;margin-top:2.4vh}.cards{grid-template-columns:repeat(3,1fr)}.cards4{grid-template-columns:repeat(4,1fr)}.two{grid-template-columns:1fr 1fr}
.card{border:1px solid #e4e4e4;background:#fff;padding:16px 16px 14px;min-height:150px;cursor:pointer;transition:.35s ease}
.dark .card{background:transparent;border-color:rgba(255,255,255,.18);color:#fff}
.card .n{font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.card h3{margin:8px 0;font-family:var(--serif);font-weight:500;font-size:clamp(20px,1.6vw,28px)}
.card p{margin:0;font-size:14.5px;line-height:1.4;color:#333}.dark .card p{color:rgba(255,255,255,.78)}
.card.hot,.card:hover{transform:translateY(-4px);border-color:#111}.card.hot{background:#111;color:#fff}.card.hot p{color:rgba(255,255,255,.84)}
table{width:100%;border-collapse:collapse;margin-top:1.8vh;font-size:15.5px}
th,td{text-align:left;padding:11px 10px;border-bottom:1px solid #e4e4e4;vertical-align:top;line-height:1.35}
th{font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#666;font-weight:500}
.prompt{margin-top:2.4vh;border:1px solid #111;background:#fff;padding:26px 28px;font-family:var(--serif);font-size:clamp(24px,2.2vw,36px);line-height:1.25}
.caret{display:inline-block;width:2px;height:.85em;background:var(--gold);margin-left:4px;animation:blink 1s steps(1) infinite;vertical-align:-2px}
@keyframes blink{50%{opacity:0}}
.meter{margin-top:3vh}.track{height:10px;background:#e8e8e8}.track i{display:block;height:100%;width:0;background:#111}
.show .track i{width:100%;transition:width 1.1s cubic-bezier(.2,.7,.2,1)}
.scale{display:flex;justify-content:space-between;margin-top:8px;font-family:var(--mono);font-size:12px;color:#666}
.stack{display:grid;gap:10px;margin-top:2.4vh;max-width:760px}
.layer{display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center;padding:14px 16px;background:#fff;border:1px solid #e4e4e4}
.layer b{font-family:var(--serif);font-size:24px;font-weight:500}
.sheet{margin-top:2vh;display:grid;grid-template-columns:repeat(5,1fr);border:1px solid #111}
.cell{min-height:128px;padding:12px;border-right:1px solid #e4e4e4;background:#fff}.cell:last-child{border-right:0}
.cell .h{font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}
.cell p{margin:8px 0 0;font-size:14px;line-height:1.35}
.quote{margin-top:2vh;font-family:var(--serif);font-size:clamp(34px,3.3vw,56px);line-height:1.12;letter-spacing:-.03em;max-width:18ch}
.bar{position:absolute;top:0;left:0;height:3px;background:var(--gold);width:0;z-index:3;transition:width .35s}
.help{position:fixed;right:16px;bottom:12px;z-index:6;font-family:var(--mono);font-size:11px;letter-spacing:.08em;color:#888}
body.clean .help{display:none}
"""

JS = r"""
const slides=[...document.querySelectorAll('.slide')];
const bar=document.getElementById('bar');
let si=0,bi=0;
const beats=s=>[...s.querySelectorAll('[data-beat]')];
function render(){
  slides.forEach((s,i)=>{const on=i===si;s.classList.toggle('on',on);beats(s).forEach((el,k)=>el.classList.toggle('show',on&&k<=bi));});
  const total=slides.reduce((n,s)=>n+Math.max(beats(s).length,1),0);
  const done=slides.slice(0,si).reduce((n,s)=>n+Math.max(beats(s).length,1),0)+bi+1;
  bar.style.width=Math.min(100,(done/total)*100)+'%';
}
function next(){const list=beats(slides[si]);if(bi<list.length-1)bi++;else if(si<slides.length-1){si++;bi=0;}render();}
function prev(){if(bi>0)bi--;else if(si>0){si--;bi=Math.max(beats(slides[si]).length-1,0);}render();}
document.addEventListener('keydown',e=>{
  if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();next();}
  else if(['ArrowLeft','PageUp','Backspace'].includes(e.key)){e.preventDefault();prev();}
  else if(e.key==='h'||e.key==='H')document.body.classList.toggle('clean');
});
document.getElementById('stage').addEventListener('click',e=>{
  const card=e.target.closest('[data-focus]');
  if(card){card.parentElement.querySelectorAll('[data-focus]').forEach(el=>el.classList.remove('hot'));card.classList.add('hot');return;}
  if(e.clientX/innerWidth>0.22)next();else prev();
});
render();
"""


def render_html(session):
    parts = []
    n = len(session["slides"])
    for i, slide in enumerate(session["slides"], 1):
        theme = slide.get("theme", "light")
        parts.append(
            f'<section class="slide {theme}">'
            f'<div class="top"><span>{esc(session["component"])} · {esc(session["minutes"])} min</span><span>{esc(slide.get("clock",""))}</span></div>'
            f'{slide_body(slide)}'
            f'<div class="foot"><span>{esc(session["title"])}</span><span>{i:02d} / {n:02d}</span></div>'
            f"</section>"
        )
    html = f"""<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>{esc(session["num"])} {esc(session["title"])} · PE Masterclass</title>
<style>{CSS}</style></head><body>
<div class="stage" id="stage"><div class="bar" id="bar"></div>
{''.join(parts)}
</div>
<div class="help">Right arrow next beat · left arrow back · click a card · H hides this</div>
<script>{JS}</script></body></html>"""
    path = SLIDES / f"{session['file']}.html"
    path.write_text(html, encoding="utf-8")
    return path


class ScriptPDF(FPDF):
    def __init__(self, title):
        super().__init__()
        self.session_title = title
        self.add_font("Inter", "", FONT)
        self.add_font("Inter", "B", FONT_B)
        self.set_auto_page_break(auto=True, margin=18)

    def header(self):
        if self.page_no() == 1:
            return
        self.set_x(self.l_margin)
        self.set_font("Inter", "", 9)
        self.set_text_color(80, 80, 80)
        self.multi_cell(self.epw, 6, "Norland Academy  ·  Stator Capital  ·  " + self.session_title)
        self.set_draw_color(184, 134, 11)
        self.set_line_width(0.4)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("Inter", "", 9)
        self.set_text_color(120, 120, 120)
        self.cell(0, 8, f"{self.page_no()}", align="R")


def write_block(pdf, text, size=11, style="", height=6, color=(20, 20, 20)):
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Inter", style, size)
    pdf.set_text_color(*color)
    pdf.multi_cell(pdf.epw, height, text)


def render_pdf(session, markdown: str):
    pdf = ScriptPDF(f"Session {session['num']}  ·  {session['title']}")
    pdf.add_page()
    write_block(pdf, "NORLAND ACADEMY  ·  BY STATOR CAPITAL", 11, "B", 8, (184, 134, 11))
    write_block(pdf, session["title"], 22, "B", 10, (0, 0, 0))
    write_block(pdf, f"Session {session['num']} of 8  ·  {session['minutes']} minutes  ·  {session['component']}", 11, "", 6, (40, 40, 40))
    write_block(pdf, "Swapnil Jambhulkar, Managing Partner, Stator Capital", 11, "", 6, (40, 40, 40))
    pdf.ln(2)
    write_block(pdf, "Read at a measured pace. Hold every writing slide for the minutes marked in the clock. That is how the session reaches its runtime. Arrow through the HTML deck while you speak.", 10, "", 5, (40, 40, 40))
    pdf.ln(2)
    for raw in markdown.splitlines():
        line = raw.rstrip()
        if not line:
            pdf.ln(2)
            continue
        if line.startswith("# "):
            continue
        if line.startswith("## "):
            pdf.ln(2)
            write_block(pdf, line[3:], 14, "B", 7, (0, 0, 0))
            pdf.set_draw_color(184, 134, 11)
            pdf.set_line_width(0.3)
            y = pdf.get_y()
            pdf.line(10, y, 70, y)
            pdf.ln(2)
            continue
        if line.startswith("### "):
            pdf.ln(1)
            write_block(pdf, line[4:], 12, "B", 6, (0, 0, 0))
            continue
        write_block(pdf, line, 11, "", 6, (20, 20, 20))
    path = PDFS / f"{session['file']}.pdf"
    pdf.output(str(path))
    return path


def index_html(sessions):
    links = "\n".join(
        f'<a href="slides/{s["file"]}.html"><span>{s["num"]}</span><strong>{esc(s["title"])}</strong><em>{s["minutes"]} min · {esc(s["component"])}</em></a>'
        for s in sessions
    )
    html = f"""<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"/>
<title>PE Masterclass</title>
<style>
body{{margin:0;background:#000;color:#fff;font-family:Inter,Helvetica,Arial,sans-serif}}
main{{max-width:820px;margin:0 auto;padding:64px 24px 80px}}
p.k{{letter-spacing:.18em;text-transform:uppercase;color:#b8860b;font-size:12px}}
h1{{font-weight:500;font-size:48px;letter-spacing:-.03em;margin:8px 0 12px}}
p{{color:#bbb;line-height:1.5;max-width:62ch}}
a{{display:grid;grid-template-columns:52px 1fr;gap:8px 16px;color:#fff;text-decoration:none;border-top:1px solid #222;padding:18px 0}}
a span{{color:#b8860b;font-family:ui-monospace,monospace}}
a strong{{font-size:22px;font-weight:500}}
a em{{grid-column:2;color:#888;font-style:normal;font-size:14px}}
</style></head><body><main>
<p class="k">Norland Academy · Stator Capital</p>
<h1>Private Equity Masterclass</h1>
<p>Eight sessions, about 52 minutes each. Open a deck, then use the right arrow. Scripts and PDFs sit in the scripts and pdf folders beside this file.</p>
{links}
</main></body></html>"""
    (ROOT / "index.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    from sessions_data import SESSIONS

    for session in SESSIONS:
        script = (SCRIPTS / f"{session['file']}.md").read_text(encoding="utf-8")
        html_path = render_html(session)
        pdf_path = render_pdf(session, script)
        print(html_path.name, pdf_path.name)
    index_html(SESSIONS)
    print("index.html")
