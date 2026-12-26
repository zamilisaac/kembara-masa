"""Gabungkan src/ menjadi public/index.html. Jalankan: python3 build.py"""
from pathlib import Path
r = Path(__file__).parent
s = lambda n: (r / "src" / n).read_text(encoding="utf-8")
head = (s("head.html")
        .replace("/*DATA2*/", s("data2.js").replace("/*DATA3*/", s("data3.js") + s("data4.js") + s("data5.js")))
        .replace("/*AUDIO*/", s("audio.js")))
game = s("game.js").replace("/*LV2*/", "".join(map(s, ["lv2.js", "art.js", "hub.js", "mini.js", "mini2.js", "mini3.js", "mini4.js", "plus.js"])))
(r / "public" / "index.html").write_text(head + s("engine3d.js") + game, encoding="utf-8")
