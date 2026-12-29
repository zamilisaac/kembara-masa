"""Gabungkan src/ (Tahun 6) dan src5/ (Tahun 5) menjadi public/. Jalankan: python3 build.py"""
import re
from pathlib import Path
r = Path(__file__).parent
s = lambda n, d="src": (r / d / n).read_text(encoding="utf-8")
s5 = lambda n: s(n, "src5")

def cut(t, a, b, new=""):
    """Ganti bahagian dari a hingga sebelum b."""
    i = t.index(a); j = t.index(b, i) if b else len(t)
    return t[:i] + new + t[j:]

def rep(t, *pairs):
    for a, b in pairs:
        assert a in t, a[:90]
        t = t.replace(a, b)
    return t

def tahun6():
    head = (s("head.html")
            .replace("/*DATA2*/", s("rasmi.js") + s("data2.js").replace("/*DATA3*/", s("data3.js") + s("data4.js") + s("data5.js")))
            .replace("/*AUDIO*/", s("audio.js")))
    game = s("game.js").replace("/*LV2*/", "".join(map(s, ["lv2.js", "art.js", "hub.js", "mini.js", "mini2.js", "mini3.js", "mini4.js", "plus.js", "hadiah.js", "ajar.js", "jelajah.js", "ragam.js", "kampung.js", "nilai.js", "nota.js"])))
    return head + s("engine3d.js") + game

def tahun5():
    key = ("kembara1963", "kembara5")
    head = rep(s("head.html"), key, ("<title>Kembara masa</title>", "<title>Kembara Masa Tahun 5</title>"))
    head = re.sub(r'(<meta name="claude:search" content=")[^"]*', r'\1Game aksi 3D rentas masa untuk ulang kaji Sejarah Tahun 5 KSSR, 25 permainan berbeza.', head)
    head = cut(head, "const LV=[", "const UPS=", s5("data.js"))
    head = head.replace("/*DATA2*/", s5("rasmi.js")).replace("/*AUDIO*/", s("audio.js")).replace(">Tahun 6</button>", ">Tahun 5</button>")
    lv2 = cut(s("lv2.js"), "/* ===== peta sebenar", None)
    art = s("art.js")
    art = cut(art, "const ICON=[", "/* haiwan peneman */")
    art = cut(art, "/* 24 pelekat album */", "const award=")
    art = cut(art, "/* objek sejarah & tiang", None)
    hub = s("hub.js")
    hub = cut(hub, "const NOW=", "const VS=", "const NOW=new Date().getFullYear(),YR=LV.map(l=>l.y||NOW);\n")
    hub = cut(hub, "const isle=c=>{", "function hub(){", s5("isle.js"))
    hub = cut(hub, "const litPips=", "const showIsle=", "const litPips=()=>{HB.orb.forEach((o,i)=>o.material=ST[24+i]&&S.al[ST[24+i].id]?PM('#ff5fa2',{emissive:'#ff2d86',emissiveIntensity:1.3}):EN);HB.pips.forEach((p,i)=>p.material=S.al[ST[i].id]?PM('#ffd23f',{emissive:'#ffb000',emissiveIntensity:1}):EN)};\n")
    hub = re.sub(r"const charge=k=>\{if\(R\.pw==null\|\|R\.ph=='mini'&&\[[\d,]+\]\.includes\(R\.i\)\)return;", "const charge=k=>{if(R.pw==null)return;if(R.ph=='mini'&&!MINI[R.i].pw)return hidePw();", hub); assert "return hidePw()" in hub
    mini = cut(s("mini.js"), "/* ---------- 11.1 game irama", None)
    m = re.search(r"const later2=.*", s("mini.js")).group(0); mini += m + "\n"
    m3 = s("mini3.js"); i = m3.index("const atP="); m3 = m3[i:m3.index("/* ---------- pecah halangan")]
    m4 = s("mini4.js"); i = m4.index("const bar=("); m4 = m4[i:m4.index("\n", i) + 1]
    plus = cut(s("plus.js"), "const OPT={", "function dengar()")
    body = "".join([lv2, art, hub, mini, m3, m4] + [s5(n) for n in ["kit.js", "g6.js", "g7.js", "g8.js", "g9.js", "daftar.js"]] + [plus, s("hadiah.js"), s("ajar.js"), s("jelajah.js"), s("ragam.js"), s("kampung.js"), s5("nilai.js"), s5("nota.js")])
    game = s("game.js")
    game = cut(game, "const ledM=", "/*LV2*/", "const MS=[];\n")
    game = rep(game, key, ("[i];\n (i==5?", "[i]||['palm','palm','bush','pot'];\n (i==5?"),
               ("![MBAD,MFLY,MCANNON,MMAZE].includes(MINI[R.i])", "!MINI[R.i].joy"),
               ("Maharaja Lupa pecahkan Jam Malaysia!", "Maharaja Lupa curi sejarah kita!"))
    game = cut(game, "s.id[0]=='n'?'Pasang peta negeri'", "}</small>`;if(h&&R.seen", "s.id[0]=='w'?'Main Lastik Wira':LV[+s.id.slice(1)].place")
    game = cut(game, "function end(ch){", "/* ===== gelung", s5("tamat.js"))
    return head + s("engine3d.js") + game.replace("/*LV2*/", body)

LAMAN = "https://kembara-masa.pages.dev/"

def pratonton(t, nama, alamat, tajuk, isi):
    """Kad preview untuk WhatsApp, Telegram, Facebook dan Threads. Tukar v= bila gambar berubah."""
    img = f"{LAMAN}og/{nama}.jpg?v=1"
    m = [f'<meta name="description" content="{isi}">'] if 'name="description"' not in t else []
    m += [f'<meta property="og:{k}" content="{v}">' for k, v in [
        ("type", "website"), ("site_name", "Kembara Masa"), ("locale", "ms_MY"), ("url", LAMAN + alamat),
        ("title", tajuk), ("description", isi), ("image", img), ("image:type", "image/jpeg"),
        ("image:width", "1200"), ("image:height", "630"), ("image:alt", tajuk)]]
    m += ['<meta name="twitter:card" content="summary_large_image">', f'<link rel="canonical" href="{LAMAN + alamat}">']
    i = t.index("<title>")
    return t[:i] + "\n".join(m) + "\n" + t[i:]

if __name__ == "__main__":
    kad = {"t5": ("Kembara Masa: Sejarah Tahun 5", "25 permainan ikut silibus. Percuma, terus main dalam telefon."),
           "t6": ("Kembara Masa: Sejarah Tahun 6", "32 permainan ikut silibus. Percuma, terus main dalam telefon."),
           "utama": ("Kembara Masa: Game Sejarah Tahun 5 dan 6", "57 permainan ikut silibus. Percuma, tak perlu install. Pilih tahun dan terus main.")}
    (r / "public" / "og").mkdir(parents=True, exist_ok=True)
    for g in kad:
        (r / "public" / "og" / f"{g}.jpg").write_bytes((r / "aset" / "og" / f"{g}.jpg").read_bytes())
    for t, f in ((tahun6, "t6"), (tahun5, "t5")):
        (r / "public" / f).mkdir(parents=True, exist_ok=True)
        (r / "public" / f / "index.html").write_text(pratonton(t(), f, f + "/", *kad[f]), encoding="utf-8")
    fonts = "".join(re.findall(r"@font-face\{.*?\}\n", s("head.html")))
    (r / "public" / "index.html").write_text(pratonton(s("utama.html").replace("/*FONT*/", fonts), "utama", "", *kad["utama"]), encoding="utf-8")
