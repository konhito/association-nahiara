export const flowerPetals = "M80 80 C58 66 55 33 80 15 C105 33 102 66 80 80 C102 94 105 127 80 145 C55 127 58 94 80 80";

export async function downloadPostcard(entries, copy, drawTree) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 800;
  const ink = canvas.getContext("2d");
  const sky = new Image();
  sky.src = "/botanical-tree/" + (drawTree ? "sky-floating.webp" : "night-floating.webp");
  await sky.decode();
  const scale = Math.max(1200 / sky.width, 800 / sky.height);
  ink.drawImage(sky, (1200 - sky.width * scale) / 2, (800 - sky.height * scale) / 2, sky.width * scale, sky.height * scale);
  const shade = ink.createLinearGradient(0, 0, 0, 800);
  shade.addColorStop(0, "#07121ee0");
  shade.addColorStop(.24, "#07121e12");
  shade.addColorStop(.72, "#07121e12");
  shade.addColorStop(1, "#07121eee");
  ink.fillStyle = shade;
  ink.fillRect(0, 0, 1200, 800);
  drawTree?.(ink, 600, 126, 547);

  ink.strokeStyle = "#edc288";
  ink.fillStyle = "#fff1dc";
  ink.lineWidth = 1;
  ink.strokeRect(25.5, 25.5, 1149, 749);
  ink.textAlign = "center";
  ink.font = "19px Georgia";
  ink.fillText("U N I V E R S O   N A H I A R A", 600, 69);
  ink.font = "italic 48px Georgia";
  ink.fillText(copy.title, 600, 121);
  ink.font = "18px Georgia";
  ink.fillText(entries.map((entry) => copy.sky[entry.code].title).join("   /   "), 600, 739);

  const positions = [[235, 324], [965, 295], [948, 527]];
  entries.forEach((entry, index) => {
    const [x, y] = positions[index];
    ink.save();
    ink.translate(x, y);
    ink.shadowColor = "#faac56";
    ink.shadowBlur = 8;
    const origin = entry.lines[0][0][0];
    const paths = entry.lines.map((line) => line.map(([ra, dec]) => [
      ((ra - origin + 540) % 360 - 180) * Math.cos(dec * Math.PI / 180), -dec,
    ]));
    const points = paths.flat();
    const xs = points.map(([px]) => px);
    const ys = points.map(([, py]) => py);
    const left = Math.min(...xs);
    const top = Math.min(...ys);
    const width = Math.max(...xs) - left;
    const height = Math.max(...ys) - top;
    const zoom = 155 / Math.max(width, height, 1);
    const project = ([px, py]) => [(px - left - width / 2) * zoom, (py - top - height / 2) * zoom];
    for (const path of paths) {
      ink.beginPath();
      const [first, ...rest] = path.map(project);
      ink.moveTo(...first);
      for (const point of rest) ink.lineTo(...point);
      ink.stroke();
    }
    for (const point of points) {
      ink.beginPath();
      ink.arc(...project(point), 2, 0, 2 * Math.PI);
      ink.fill();
    }
    ink.restore();
  });
  const petals = new Path2D(flowerPetals);
  ink.save();
  ink.translate(172, 473);
  ink.scale(.78, .78);
  ink.translate(80, 80);
  ink.shadowColor = "#ffbb6f";
  ink.shadowBlur = 16;
  for (let index = 0; index < 3; index++) {
    ink.rotate(Math.PI / 3);
    ink.translate(-80, -80);
    ink.stroke(petals);
    ink.translate(80, 80);
  }
  ink.restore();

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Postcard export failed");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "nahiara-botanical-sky.png";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
