"""
One-off script used to generate clearly-labelled placeholder assets
(portrait silhouette, project preview images, CV PDF) for the portfolio.
Not part of the shipped app — safe to delete after replacing the real
assets described in each file's comment.
"""
from PIL import Image, ImageDraw, ImageFont
import os

BASE = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(BASE, "public")


def get_font(size):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def make_profile_placeholder():
    size = (500, 620)
    img = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Simple flat silhouette: head + shoulders, so it reads clearly as a
    # placeholder while still framing correctly inside the circular crop.
    fill = (226, 220, 245, 255)
    # Head
    draw.ellipse([170, 70, 330, 230], fill=fill)
    # Shoulders / bust
    draw.pieslice([90, 300, 410, 620], 180, 360, fill=fill)
    draw.rectangle([90, 460, 410, 620], fill=fill)

    font = get_font(22)
    text = "Replace with real portrait"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((size[0] - tw) / 2, size[1] - 40), text, fill=(90, 60, 140, 255), font=font)

    img.save(os.path.join(PUBLIC, "profile.png"))


def make_project_placeholder(index, label):
    size = (900, 560)
    img = Image.new("RGB", size, (7, 16, 33))
    draw = ImageDraw.Draw(img)

    # Diagonal gradient-style bands using purple/blue accents
    for i in range(0, size[0] + size[1], 14):
        shade = 20 + (i % 140)
        color = (60 + shade // 3, 40 + shade // 4, 130 + shade // 2)
        draw.line([(i, 0), (0, i)], fill=color, width=6)

    overlay = Image.new("RGBA", size, (2, 8, 23, 190))
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    draw = ImageDraw.Draw(img)

    title_font = get_font(40)
    sub_font = get_font(22)

    title = f"Project {index:02d}"
    bbox = draw.textbbox((0, 0), title, font=title_font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((size[0] - tw) / 2, size[1] / 2 - 50), title, fill=(196, 181, 253), font=title_font)

    bbox2 = draw.textbbox((0, 0), label, font=sub_font)
    tw2 = bbox2[2] - bbox2[0]
    draw.text(((size[0] - tw2) / 2, size[1] / 2 + 10), label, fill=(148, 163, 184), font=sub_font)

    draw.text((24, 24), "Placeholder image — replace in public/projects/", fill=(100, 116, 139), font=get_font(16))

    img.save(os.path.join(PUBLIC, "projects", f"project-{index}.jpg"), quality=90)


if __name__ == "__main__":
    os.makedirs(os.path.join(PUBLIC, "projects"), exist_ok=True)
    make_profile_placeholder()
    make_project_placeholder(1, "Personal Portfolio Website")
    make_project_placeholder(2, "Object-Oriented Programming Projects")
    make_project_placeholder(3, "Embedded Systems Exploration")
    print("Assets generated.")
