#!/usr/bin/env python3
"""Genera ilustraciones de ejemplo marcadas. No son fotos de PisArte."""

from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "img" / "ejemplos"
OUT.mkdir(parents=True, exist_ok=True)

BANNER = """
  <rect x="0" y="0" width="100%" height="72" fill="#2f4a3c"/>
  <text x="50%" y="46" text-anchor="middle" fill="#f4f1ea" font-family="Georgia, serif" font-size="28" font-weight="700">IMAGEN DE EJEMPLO</text>
"""

FOOT = """
  <rect x="0" y="calc(100% - 56px)" width="100%" height="56" fill="#2f4a3c"/>
  <text x="50%" y="calc(100% - 22px)" text-anchor="middle" fill="#f4f1ea" font-family="Georgia, serif" font-size="18">No es una alfombra de PisArte ni de un cliente</text>
"""


def svg(w, h, body, title):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}">
  <title>{title}</title>
  <rect width="{w}" height="{h}" fill="#efeae2"/>
  {body}
  {BANNER}
  <rect x="0" y="{h-56}" width="{w}" height="56" fill="#2f4a3c"/>
  <text x="{w/2}" y="{h-22}" text-anchor="middle" fill="#f4f1ea" font-family="Georgia, serif" font-size="18">No es una alfombra de PisArte ni de un cliente</text>
</svg>
'''


def write(name, content):
    (OUT / name).write_text(content, encoding="utf-8")


# Hero ambiente
write(
    "ambiente-inicio.svg",
    svg(
        1200,
        900,
        """
  <rect x="0" y="72" width="1200" height="520" fill="#e7e1d6"/>
  <rect x="0" y="592" width="1200" height="252" fill="#d8cfc0"/>
  <rect x="80" y="140" width="220" height="280" fill="#cfd8d2"/>
  <rect x="980" y="180" width="140" height="220" fill="#c5cec8"/>
  <ellipse cx="600" cy="640" rx="340" ry="70" fill="#c9bfb0"/>
  <rect x="300" y="500" width="600" height="220" rx="8" fill="#c45b6a"/>
  <rect x="340" y="530" width="240" height="160" fill="#e8a0a8"/>
  <rect x="620" y="540" width="230" height="140" fill="#8f2f3d"/>
  <text x="600" y="430" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="26">Ambiente de ejemplo</text>
""",
        "Imagen de ejemplo de un ambiente con una alfombra ilustrada",
    ),
)

write(
    "textura.svg",
    svg(
        900,
        900,
        """
  <g fill="#d9d0c4">
    <circle cx="160" cy="220" r="46"/><circle cx="260" cy="220" r="46"/><circle cx="360" cy="220" r="46"/>
    <circle cx="460" cy="220" r="46"/><circle cx="560" cy="220" r="46"/><circle cx="660" cy="220" r="46"/><circle cx="760" cy="220" r="46"/>
    <circle cx="210" cy="310" r="46"/><circle cx="310" cy="310" r="46"/><circle cx="410" cy="310" r="46"/>
    <circle cx="510" cy="310" r="46"/><circle cx="610" cy="310" r="46"/><circle cx="710" cy="310" r="46"/>
    <circle cx="160" cy="400" r="46"/><circle cx="260" cy="400" r="46"/><circle cx="360" cy="400" r="46"/>
    <circle cx="460" cy="400" r="46"/><circle cx="560" cy="400" r="46"/><circle cx="660" cy="400" r="46"/><circle cx="760" cy="400" r="46"/>
    <circle cx="210" cy="490" r="46"/><circle cx="310" cy="490" r="46"/><circle cx="410" cy="490" r="46"/>
    <circle cx="510" cy="490" r="46"/><circle cx="610" cy="490" r="46"/><circle cx="710" cy="490" r="46"/>
    <circle cx="160" cy="580" r="46"/><circle cx="260" cy="580" r="46"/><circle cx="360" cy="580" r="46"/>
    <circle cx="460" cy="580" r="46"/><circle cx="560" cy="580" r="46"/><circle cx="660" cy="580" r="46"/><circle cx="760" cy="580" r="46"/>
    <circle cx="210" cy="670" r="46"/><circle cx="310" cy="670" r="46"/><circle cx="410" cy="670" r="46"/>
    <circle cx="510" cy="670" r="46"/><circle cx="610" cy="670" r="46"/><circle cx="710" cy="670" r="46"/>
  </g>
  <g fill="#c4b8a8">
    <circle cx="160" cy="220" r="18"/><circle cx="360" cy="220" r="18"/><circle cx="560" cy="220" r="18"/><circle cx="760" cy="220" r="18"/>
    <circle cx="310" cy="310" r="18"/><circle cx="510" cy="310" r="18"/><circle cx="710" cy="310" r="18"/>
    <circle cx="160" cy="400" r="18"/><circle cx="360" cy="400" r="18"/><circle cx="560" cy="400" r="18"/><circle cx="760" cy="400" r="18"/>
    <circle cx="310" cy="490" r="18"/><circle cx="510" cy="490" r="18"/><circle cx="710" cy="490" r="18"/>
    <circle cx="160" cy="580" r="18"/><circle cx="360" cy="580" r="18"/><circle cx="560" cy="580" r="18"/><circle cx="760" cy="580" r="18"/>
  </g>
  <text x="450" y="760" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="24">Textura ilustrada de ejemplo</text>
""",
        "Imagen de ejemplo de textura de tufting",
    ),
)

write(
    "proceso.svg",
    svg(
        1200,
        800,
        """
  <rect x="80" y="160" width="320" height="480" rx="16" fill="#d7e0da"/>
  <rect x="440" y="160" width="320" height="480" rx="16" fill="#cfd8d2"/>
  <rect x="800" y="160" width="320" height="480" rx="16" fill="#d7e0da"/>
  <rect x="140" y="240" width="200" height="260" fill="#b7c4bc"/>
  <circle cx="600" cy="340" r="90" fill="#3d6b58"/>
  <rect x="860" y="280" width="200" height="180" fill="#8aa394"/>
  <text x="240" y="560" text-anchor="middle" fill="#2c3330" font-family="Georgia, serif" font-size="22">Bastidor</text>
  <text x="600" y="560" text-anchor="middle" fill="#2c3330" font-family="Georgia, serif" font-size="22">Color</text>
  <text x="960" y="560" text-anchor="middle" fill="#2c3330" font-family="Georgia, serif" font-size="22">Terminación</text>
  <text x="600" y="700" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="22">Ilustración de ejemplo, no es foto del taller</text>
""",
        "Ilustración de ejemplo del proceso de trabajo",
    ),
)

patterns = {
    "tendencia": (
        900,
        750,
        """
  <rect x="90" y="140" width="720" height="500" rx="10" fill="#c45b6a"/>
  <path d="M120 180 C 280 160, 340 280, 480 240 S 700 180, 780 260 L 780 600 L 120 600 Z" fill="#e8a0a8"/>
  <circle cx="280" cy="360" r="70" fill="#8f2f3d"/>
  <circle cx="560" cy="470" r="90" fill="#f0c2c6"/>
  <text x="450" y="690" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="22">Tendencia · ilustración de ejemplo</text>
""",
        "Imagen de ejemplo del modelo Tendencia",
    ),
    "tinta": (
        960,
        600,
        """
  <rect x="80" y="130" width="800" height="360" rx="10" fill="#f4f1ea"/>
  <ellipse cx="280" cy="280" rx="140" ry="90" fill="#2c3330"/>
  <ellipse cx="520" cy="340" rx="110" ry="70" fill="#5c6561"/>
  <ellipse cx="700" cy="250" rx="90" ry="80" fill="#1c1f1e"/>
  <ellipse cx="400" cy="360" rx="70" ry="40" fill="#8a918d"/>
  <text x="480" y="540" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="22">Tinta · ilustración de ejemplo</text>
""",
        "Imagen de ejemplo del modelo Tinta",
    ),
    "gambito-xl": (
        1110,
        540,
        """
  <rect x="70" y="120" width="970" height="320" rx="8" fill="#f4f1ea"/>
"""
        + "".join(
            f'<rect x="{70 + c * 97}" y="{120 + r * 80}" width="97" height="80" fill="{"#2c3330" if (r + c) % 2 == 0 else "#f4f1ea"}"/>'
            for r in range(4)
            for c in range(10)
        )
        + """
  <text x="555" y="490" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="22">Gambito XL · ilustración de ejemplo</text>
""",
        "Imagen de ejemplo del modelo Gambito XL",
    ),
    "acido": (
        900,
        600,
        """
  <rect x="80" y="130" width="740" height="360" rx="10" fill="#2b4c9b"/>
  <path d="M80 220 C 200 160, 280 280, 400 220 S 620 160, 820 240 L 820 490 L 80 490 Z" fill="#e36aa0"/>
  <path d="M80 300 C 220 260, 300 380, 450 320 S 680 260, 820 340 L 820 490 L 80 490 Z" fill="#f0b3d0"/>
  <text x="450" y="540" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="22">Ácido · ilustración de ejemplo</text>
""",
        "Imagen de ejemplo del modelo Ácido",
    ),
    "marco": (
        900,
        750,
        """
  <rect x="90" y="140" width="720" height="500" rx="6" fill="#2c3330"/>
  <rect x="150" y="190" width="600" height="400" fill="#e8dfd0"/>
  <rect x="210" y="240" width="480" height="300" fill="#2c3330"/>
  <text x="450" y="690" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="22">Marco · ilustración de ejemplo</text>
""",
        "Imagen de ejemplo del modelo Marco",
    ),
    "chicle": (
        1000,
        750,
        """
  <rect x="80" y="130" width="840" height="500" rx="8" fill="#f3c6d4"/>
"""
        + "".join(
            f'<rect x="{80 + c * 140}" y="{130 + r * 125}" width="140" height="125" fill="{"#e38aa8" if (r + c) % 2 == 0 else "#f8e4eb"}"/>'
            for r in range(4)
            for c in range(6)
        )
        + """
  <ellipse cx="300" cy="300" rx="70" ry="50" fill="#c45b6a" opacity="0.85"/>
  <ellipse cx="680" cy="430" rx="90" ry="55" fill="#8f2f3d" opacity="0.8"/>
  <text x="500" y="690" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="22">Chicle · ilustración de ejemplo</text>
""",
        "Imagen de ejemplo del modelo Chicle",
    ),
}

for name, (w, h, body, title) in patterns.items():
    write(f"{name}.svg", svg(w, h, body, title))
    write(
        f"{name}-ambiente.svg",
        svg(
            1200,
            900,
            f"""
  <rect x="0" y="72" width="1200" height="500" fill="#e7e1d6"/>
  <rect x="0" y="572" width="1200" height="272" fill="#d8cfc0"/>
  <rect x="90" y="150" width="200" height="260" fill="#cfd8d2"/>
  <rect x="280" y="500" width="640" height="200" rx="8" fill="#8aa394"/>
  <rect x="310" y="525" width="200" height="150" fill="#c5d4cb"/>
  <text x="600" y="400" text-anchor="middle" fill="#5c6561" font-family="Georgia, serif" font-size="24">Ambiente de ejemplo · {name}</text>
""",
            f"Imagen de ejemplo en ambiente del modelo {name}",
        ),
    )

print(f"wrote examples to {OUT}")
