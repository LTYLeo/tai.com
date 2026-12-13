"""生成「巨人定律」能力分数图（中英两版）。

风格照 OpenAI 那张 base model log-perplexity：纯黑底、细轴、横向虚线阈值、
白点浅描边、右侧引线标签、右上角自家标记。没有时间轴——横向只表示代际顺序。

输出：
    figures/giants-law.svg       英文版（网页 EN 用）
    figures/giants-law-zh.svg    中文版（网页 中文 用）
    figures/giants-law.png       预览

    python3 make_giants_chart.py
"""

from __future__ import annotations

import pathlib

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.patches import Rectangle
from PIL import Image

HERE = pathlib.Path(__file__).parent
# 字体随仓库保存，脚本不依赖任何临时目录。
FONT_DIR = pathlib.Path(__file__).parent / "fonts"

# ── 字体 ────────────────────────────────────────────────────────────────
# Inter 走拉丁字母，中文回退到系统黑体。matplotlib 3.6+ 支持按字形回退，
# 所以一个列表就能同时吃到两种字。
for weight in ("400", "600"):
    path = FONT_DIR / f"inter-{weight}.ttf"
    if path.exists():
        font_manager.fontManager.addfont(str(path))

# 中文用思源黑体：苹方在小字号下偏细，深色底上看着发虚。
for weight in ("400", "500"):
    path = FONT_DIR / f"NotoSansSC-{weight}.ttf"
    if path.exists():
        font_manager.fontManager.addfont(str(path))

plt.rcParams["font.family"] = ["Inter", "Noto Sans SC", "PingFang HK", "Hiragino Sans GB"]
plt.rcParams["svg.fonttype"] = "path"   # 文字转路径，网页不依赖访客字体

# ── 配色 ────────────────────────────────────────────────────────────────
BG = "#000000"
AXIS = "#3b414d"
TICK_TEXT = "#c3c9d4"
DIM = "#8f98a8"
LINE = "#9aa7bd"
MARKER_FILL = "#f4f6fa"
MARKER_EDGE = "#7f8b9e"
THRESHOLD = "#2c323d"
BAND = "#0e1728"

# ── 数据 ────────────────────────────────────────────────────────────────
# 分数越高能力越强。数值只用于展示相对位置，不是公开评测指标。
#   Model 1 才踩到「连贯对话」，Model 2 才踩到「思考与推理」。
POINTS = [
    ("m0", 2022.55, 32),
    ("m1e", 2023.45, 45),
    ("m1", 2024.55, 58),
]
PROJECTED = ("m2", 2026.45, 92)

THRESHOLD_LEVELS = [30, 58, 75, 92]

COPY = {
    "en": {
        "title": "Model capability score",
        "y": "Capability score",
        "unknown": "?",
        "m0": "Model 0",
        "m1e": "Model 1 early",
        "m1": "Model 1",
        "m2": "Model 2 (projected)",
        "levels": {
            30: "Basic chat",
            58: "Coherent conversation",
            75: "Thinking & Reasoning",
            92: "Expert-level reasoning",
        },
    },
    "zh": {
        "title": "模型能力分数",
        "y": "能力分数",
        "unknown": "?",
        "m0": "Model 0",
        "m1e": "Model 1 早期",
        "m1": "Model 1",
        "m2": "Model 2（预测）",
        "levels": {
            30: "基础对话",
            58: "连贯对话",
            75: "思考与推理",
            92: "专家级推理",
        },
    },
}


def build(lang: str, out_stem: str) -> None:
    c = COPY[lang]

    fig = plt.figure(figsize=(13.33, 8.12), dpi=150)
    fig.patch.set_facecolor(BG)

    ax = fig.add_axes([0.115, 0.105, 0.845, 0.765])
    ax.set_facecolor(BG)

    ax.set_ylim(18, 108)
    ax.set_xlim(2021.45, 2027.55)
    ax.set_yticks([20, 40, 60, 80, 100])
    ax.set_xticks([])          # 不是时间序列，横向只表示代际顺序

    # 只留左边那条轴，其余边框去掉
    for side in ("top", "right", "bottom"):
        ax.spines[side].set_visible(False)
    ax.spines["left"].set_color(AXIS)
    ax.spines["left"].set_linewidth(1.0)

    ax.tick_params(axis="y", colors=TICK_TEXT, length=4, width=1,
                   direction="out", labelsize=12, pad=8)

    # ── 阈值线 ──
    for level in THRESHOLD_LEVELS:
        ax.axhline(level, color=THRESHOLD, linewidth=1.0,
                   linestyle=(0, (1.6, 2.6)), zorder=1)
        ax.text(2021.52, level + 1.6, c["levels"][level], color=TICK_TEXT,
                fontsize=12.6, va="bottom", ha="left", zorder=3)

    # ── 折线 ──
    xs = [p[1] for p in POINTS]
    ys = [p[2] for p in POINTS]
    ax.plot(xs, ys, color=LINE, linewidth=1.7, zorder=4, solid_capstyle="round")
    ax.plot([xs[-1], PROJECTED[1]], [ys[-1], PROJECTED[2]],
            color=LINE, linewidth=1.7, linestyle=(0, (5, 4)), alpha=0.75, zorder=4)

    # ── 点 ──
    for _, x, y in POINTS:
        ax.plot(x, y, marker="o", markersize=8.5, markerfacecolor=MARKER_FILL,
                markeredgecolor=MARKER_EDGE, markeredgewidth=1.2, zorder=6)

    px, py = PROJECTED[1], PROJECTED[2]
    ax.plot(px, py, marker="o", markersize=8.5, markerfacecolor=MARKER_FILL,
            markeredgecolor=MARKER_EDGE, markeredgewidth=1.2, zorder=6)

    # ── 点标签（引线朝上）──
    for key, x, y in POINTS:
        ax.annotate(c[key], xy=(x, y), xytext=(x, y + 5.2),
                    color="#ffffff", fontsize=13.6, ha="center", va="bottom",
                    arrowprops=dict(arrowstyle="-", color=DIM, linewidth=0.9,
                                    shrinkA=2, shrinkB=3), zorder=7)

    # ── 预测点：右侧引线标签 ──
    ax.annotate(c["m2"], xy=(px, py), xytext=(2026.62, py - 0.8),
                color="#ffffff", fontsize=13.6, ha="left", va="center",
                arrowprops=dict(arrowstyle="-", color=DIM, linewidth=0.9,
                                shrinkA=2, shrinkB=3), zorder=7)

    # ── 顶部「还没人到达」色带 ──
    ax.add_patch(Rectangle((2021.45, 100.5), 6.1, 7.0, facecolor=BAND,
                           edgecolor="none", zorder=2))
    ax.text(2021.58, 104, c["unknown"], color="#5b6a85", fontsize=12,
            va="center", zorder=3)

    # ── 轴标题与图表标题 ──
    ax.set_ylabel(c["y"], color=TICK_TEXT, fontsize=14, labelpad=18)
    fig.text(0.045, 0.945, c["title"], color="#ffffff", fontsize=19.5,
             weight="semibold", ha="left", va="center")

    # ── 右上角标记 ──
    logo_path = HERE / "logo.png"
    if logo_path.exists():
        logo = Image.open(logo_path).convert("RGBA")
        logo_ax = fig.add_axes([0.925, 0.905, 0.038, 0.062])
        logo_ax.imshow(logo)
        logo_ax.axis("off")

    out_svg = HERE / "figures" / f"{out_stem}.svg"
    out_png = HERE / "figures" / f"{out_stem}.png"
    out_svg.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(out_svg, facecolor=BG, format="svg")
    fig.savefig(out_png, facecolor=BG, dpi=150)
    plt.close(fig)
    print(f"  ✓ {out_svg.name}  {out_svg.stat().st_size // 1024} KB")


if __name__ == "__main__":
    build("en", "giants-law")
    build("zh", "giants-law-zh")
