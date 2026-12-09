"""Render Manim camera frames for the geometric projection, without a LaTeX installation."""
import argparse
import math
from pathlib import Path
import numpy as np
from manim import Arrow, Camera, DashedLine, Dot, Line, config, tempconfig
from model import two_level

PAPER="#F7F4EB"; INK="#183B41"; BLUE="#176F74"; RUST="#AB522F"; FAINT="#BCD0C8"
def vec(x,y):
    return np.array([x,y,0.])

def run(cache):
    (cache/"graphics").mkdir(parents=True,exist_ok=True)
    with tempconfig({"pixel_width":640,"pixel_height":328,"frame_width":9.6,
                     "frame_height":4.92,"background_color":PAPER}):
        cam=Camera()
        origin=vec(-3.4,-1.22)
        for cue in range(4):
            for step in range(13):
                t=step/12
                angles=[(34,23),(23,12),(12,math.degrees(math.asin(.1))),(math.degrees(math.asin(.1)),18)]
                a,b=angles[cue]
                angle=math.radians(a+(b-a)*t)
                gx,gy=4.65*math.cos(angle),4.65*math.sin(angle)
                foot=origin+vec(gx,0); tip=origin+vec(gx,gy)
                objs=[Line(origin-vec(.4,0),origin+vec(7.0,0),color=FAINT,stroke_width=6),
                      DashedLine(tip,foot,color=RUST,stroke_width=4,dash_length=.12),
                      Arrow(origin,foot,buff=0,color=RUST,stroke_width=7,max_tip_length_to_length_ratio=.08),
                      Arrow(origin,tip,buff=0,color=BLUE,stroke_width=8,max_tip_length_to_length_ratio=.08),
                      Dot(origin,color=INK,radius=.065)]
                cam.reset(); cam.capture_mobjects(objs)
                cam.get_image().convert("RGB").save(cache/"graphics"/f"gap-{cue}-{step}.png")
        assert abs(two_level(math.sin(math.asin(.1))**2,2)-.02)<1e-10

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--cache",type=Path,required=True)
    run(p.parse_args().cache)
