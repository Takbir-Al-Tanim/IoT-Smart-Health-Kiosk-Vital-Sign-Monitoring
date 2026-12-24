"""Generate the original architecture diagram and a silent animated walkthrough.

Run from any directory with Python 3 and Pillow:
    python -m pip install Pillow
    python tools/build_visuals.py
The GIF is an illustration of data flow, not a recording of the hardware.
"""
from pathlib import Path
import math
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets"
OUT.mkdir(exist_ok=True)
W, H = 1400, 800
BG, INK, SUB, BORDER = "#f3f7fa", "#142c40", "#536b80", "#d3dfe8"
TEAL, BLUE, PURPLE, ORANGE = "#047f78", "#2068b0", "#7554a5", "#b26917"
FONTROOT = Path("/usr/share/fonts/truetype/dejavu")
def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for path in [FONTROOT/name, Path("/Library/Fonts/Arial Bold.ttf" if bold else "/Library/Fonts/Arial.ttf"), Path("C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf")]:
        try: return ImageFont.truetype(str(path), size)
        except OSError: pass
    try: return ImageFont.truetype(name, size)
    except OSError: return ImageFont.load_default(size=size)

def t(d, xy, s, sz=22, fill=INK, bold=False, anchor=None):
    d.text(xy,s,font=font(sz,bold),fill=fill,anchor=anchor)
def box(d, bounds, fill="#ffffff", outline=BORDER, radius=16, width=2):
    d.rounded_rectangle(bounds,radius=radius,fill=fill,outline=outline,width=width)
def arrow(d, points, fill="#7895aa", width=4):
    d.line(points,fill=fill,width=width,joint="curve")
    x0,y0=points[-2]; x,y=points[-1]
    a=math.atan2(y-y0,x-x0)
    d.polygon([(x,y),(x-13*math.cos(a-.48),y-13*math.sin(a-.48)),(x-13*math.cos(a+.48),y-13*math.sin(a+.48))],fill=fill)
def packet(d, points, frac, color):
    lens=[math.dist(a,b) for a,b in zip(points,points[1:])]
    dist=sum(lens)*frac
    for a,b,L in zip(points,points[1:],lens):
        if dist<=L:
            f=dist/L if L else 0; x=a[0]+(b[0]-a[0])*f; y=a[1]+(b[1]-a[1])*f
            d.ellipse((x-11,y-11,x+11,y+11),fill=color,outline="white",width=3); return
        dist-=L

PATHS=[
  [(427,340),(485,340)],
  [(700,374),(700,410)],
  [(906,340),(963,340)],
  [(1170,378),(1170,415)],
]
STAGES=[
 ("Read the sensors","The sensors collect sample vital signs and room conditions.",TEAL),
 ("Prepare the readings","The controller gathers, filters and formats the sensor data.",BLUE),
 ("Show local feedback","The LCD displays readings; the buzzer can signal a test event.",BLUE),
 ("Send through Wi-Fi","When connected, the controller transfers readings to the cloud.",PURPLE),
 ("View on a dashboard","The cloud presents readings and trends on web or mobile.",PURPLE),
]

def draw(stage=None, progress=0):
    im=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(im)
    t(d,(48,35),"Smart Health Kiosk",43,bold=True)
    t(d,(50,92),"System architecture  /  From sensors to local and remote display",23,SUB)
    # Layer panels
    panels=[(38,145,427,643),(487,145,906,643),(966,145,1362,643)]
    colors=[TEAL,BLUE,PURPLE]
    active=[stage==0,stage in (1,2),stage in (3,4)]
    headers=[("01  SENSING","Collect measurements"),("02  PROCESSING","Prepare and show data"),("03  APPLICATION","Deliver and review")]
    for i,(b,c) in enumerate(zip(panels,colors)):
        box(d,b,"#ffffff",c if active[i] else BORDER,22,4 if active[i] else 2)
        x,y,_,_=b
        t(d,(x+21,y+19),headers[i][0],18,c,True)
        t(d,(x+21,y+49),headers[i][1],23,INK,True)
    # sensors
    for i,(name,desc) in enumerate([
      ("MAX30100","Pulse rate + oxygen saturation"),
      ("DS18B20","Body-temperature sensor"),
      ("AD8232","Single-lead ECG signal"),
      ("DHT11","Room temperature + humidity"),
    ]):
        y=234+79*i
        box(d,(58,y,406,y+66),"#edf8f6" if stage==0 else "#f5f9fa", "#b9ded9",12)
        t(d,(73,y+9),name,20,TEAL,True); t(d,(73,y+35),desc,17,SUB)
    box(d,(58,552,406,620),"#fffbf2","#eed8aa",12)
    t(d,(73,561),"Blood pressure (reported)",19,ORANGE,True)
    t(d,(73,589),"Sensor/interface not specified",17,SUB)
    # controller
    box(d,(509,232,884,374),"#e9f2fc","#a9c9ea",15,3 if stage==1 else 2)
    t(d,(531,247),"Microcontroller",28,BLUE,True)
    t(d,(531,286),"NodeMCU / R3 board mentioned",18,SUB)
    t(d,(531,317),"Acquire  •  Filter  •  Format",20,INK,True)
    t(d,(531,344),"Board and pin map need confirmation",15,SUB)
    box(d,(509,410,884,526),"#e9f2fc" if stage==2 else "#f5f9fa","#b6cfe4",15)
    t(d,(531,425),"Local feedback",24,BLUE,True)
    t(d,(531,462),"16×2 LCD + buzzer",21,INK)
    t(d,(531,492),"Independent of the dashboard",16,SUB)
    box(d,(509,549,884,620),"#f5f9fa",BORDER,12)
    t(d,(531,559),"Power supply",19,INK,True)
    t(d,(531,587),"12 V adapter + regulation (reported)",16,SUB)
    # application
    box(d,(987,232,1341,378),"#f1edf9","#d0c0e6",15,3 if stage==3 else 2)
    t(d,(1008,248),"Wi-Fi + cloud",27,PURPLE,True)
    t(d,(1008,287),"ThingSpeak / Blynk mentioned",18,SUB)
    t(d,(1008,319),"Receive and log readings",20,INK)
    t(d,(1008,347),"Platform needs confirmation",16,SUB)
    box(d,(987,415,1341,616),"#f1edf9" if stage==4 else "#f5f9fa","#d0c0e6",15)
    t(d,(1008,435),"Web / mobile dashboard",24,PURPLE,True)
    t(d,(1008,479),"• Vital-sign readings",20,INK)
    t(d,(1008,516),"• History and trends",20,INK)
    t(d,(1008,553),"• Event notifications",20,INK)
    t(d,(1008,589),"For review, not diagnosis",16,SUB)
    for p in PATHS: arrow(d,p)
    if stage is not None:
        route={1:0,2:1,3:2,4:3}.get(stage)
        if route is not None:
            p=PATHS[route]; arrow(d,p,STAGES[stage][2],6); packet(d,p,min(0.93,progress),STAGES[stage][2])
        box(d,(38,664,1362,765),"#142c40","#142c40",20)
        label,desc,color=STAGES[stage]
        t(d,(60,681),f"STEP {stage+1} OF {len(STAGES)}",17,"#95b7ce",True)
        t(d,(60,707),label,27,"white",True)
        t(d,(479,705),desc,21,"#edf5fa")
        for i in range(len(STAGES)):
            x=1128+i*41
            d.rounded_rectangle((x,683,x+31,689),radius=3,fill="#82dacd" if i<=stage else "#4d6578")
    else:
        box(d,(38,664,1362,765),"#142c40","#142c40",20)
        t(d,(61,683),"DESIGN NOTE",18,"#95b7ce",True)
        t(d,(61,715),"Research prototype  •  Logical diagram, not a wiring guide  •  Clinical validation still required",23,"white",True)
    return im

if __name__ == "__main__":
    draw().save(OUT/"architecture.png",optimize=True)
    # Render discrete motion at 10 fps; repeat each five-step cycle.
    frames=[]
    for step in range(len(STAGES)):
        for i in range(12):
            im=draw(step,i/11).resize((1120,640),Image.Resampling.LANCZOS)
            frames.append(im.quantize(colors=128,method=Image.Quantize.MEDIANCUT))
    frames[0].save(OUT/"system-walkthrough.gif",save_all=True,append_images=frames[1:],duration=125,loop=0,optimize=True,disposal=2)
    print("Wrote architecture.png and system-walkthrough.gif")
