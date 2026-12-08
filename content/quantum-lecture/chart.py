"""Render the attainable rank-two gap errors with Manim Community 0.19."""
import json
from pathlib import Path
from manim import Scene, Rectangle, Text, LEFT, RIGHT, WHITE, tempconfig

class Ceiling(Scene):
    def construct(self):
        for i, row in enumerate(DATA):
            y = 1.7 - i * 1.1
            label = Text(f"{row[0]:.2f} bohr", font_size=32).move_to([-4.6,y,0])
            width = row[1] * 8
            bar = Rectangle(width=width,height=.42,stroke_width=0,fill_color="#43C4AF",fill_opacity=1).move_to([-2.8+width/2,y,0])
            value = Text(f"{row[1]:.3f} eV",font_size=30).next_to(bar,RIGHT,buff=.18)
            self.add(label,bar,value)

if __name__ == "__main__":
    DATA=json.loads(Path("values.json").read_text())["ceiling"]
    with tempconfig(dict(pixel_width=1200,pixel_height=470,background_color="#102e39",save_last_frame=True,write_to_movie=False,media_dir="manim-output")):
        s=Ceiling()
        s.render()
        s.renderer.camera.get_image().convert("RGB").save("ceiling.png")
