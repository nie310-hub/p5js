let img

function preload() {
  img = loadImage('./yokohama.png');

}

function setup() {
  createCanvas(windowWidth, windowHeight);
  img.resize(width, height);
  background(0);
}
function draw() {
  for (let i = 0; i < 100; i++) {
    let x = random(width);
    let y = random(height);
    let col = img.get(x, y);
    noStroke();
    fill(red(col), green(col), blue(col), 150);
    let br = brightness(col);
    let hu = hue(col);
    let sa = saturation(col);
    let diameter = map(br, 0, 255, 5, 50);
    rect(x, y, 2, diameter);
  }
}