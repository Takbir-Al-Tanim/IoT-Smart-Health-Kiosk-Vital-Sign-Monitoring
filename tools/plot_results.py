"""Recreate the paper table comparison figure from its 15 printed data pairs."""
from pathlib import Path
import csv
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]
with (ROOT / "data" / "paper-sample-comparisons.csv").open(newline="") as f:
    rows = list(csv.DictReader(f))
fig, axes = plt.subplots(1, 3, figsize=(13, 4.7), facecolor="#f3f7fa")
fig.subplots_adjust(left=.075, right=.975, bottom=.19, top=.68, wspace=.38)
fig.text(.075, .90, "Reference vs. kiosk: example readings", fontsize=22, fontweight="bold", color="#142c40")
fig.text(.075, .82, "Five printed pairs per parameter  •  Tables I–III of the manuscript  •  Not the complete evaluation", fontsize=11, color="#536b80")
for ax, (metric, unit, ylim) in zip(axes, [
    ("Body temperature","°C",(36,38.5)),
    ("Blood oxygen saturation","%",(94,100)),
    ("Pulse rate","bpm",(65,92))
]):
    subset = [r for r in rows if r["metric"] == metric]
    ids = [int(r["sample"]) for r in subset]
    ref = [float(r["reference"]) for r in subset]
    kiosk = [float(r["kiosk"]) for r in subset]
    ax.set_facecolor("white")
    ax.plot(ids,ref,"o-",label="Reference",color="#2068b0",lw=2.2,ms=6)
    ax.plot(ids,kiosk,"s--",label="Kiosk",color="#047f78",lw=2.2,ms=5.5)
    ax.set_title(metric,fontsize=13,fontweight="bold",color="#142c40",pad=12)
    ax.set_ylabel(unit,color="#536b80")
    ax.set_xlabel("Sample number",color="#536b80")
    ax.set_xticks(ids); ax.set_ylim(*ylim); ax.set_xlim(.75,5.25)
    ax.grid(axis="y",color="#dce6ef")
    for side in ["top","right"]: ax.spines[side].set_visible(False)
    for side in ["left","bottom"]: ax.spines[side].set_color("#c5d5df")
    ax.tick_params(colors="#536b80")
handles, labels = axes[0].get_legend_handles_labels()
fig.legend(handles,labels,loc="lower center",bbox_to_anchor=(.5,.025),ncol=2,frameon=False,labelcolor="#142c40")
fig.savefig(ROOT/"assets"/"sample-results.png",dpi=120,facecolor=fig.get_facecolor())
print("Wrote assets/sample-results.png")
