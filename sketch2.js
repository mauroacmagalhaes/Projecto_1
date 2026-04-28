let mic, fft;
let btnStart;
let sliderSens;
let img;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  mic = new p5.AudioIn();
  fft = new p5.FFT();
  fft.setInput(mic);

  let gui = select('#gui-container');

  btnStart = createButton('Ativar Microfone').parent(gui);
  btnStart.mousePressed(() => mic.start());

  let upload = createFileInput(handleFile).parent(gui);
  
  sliderSens = createSlider(1, 10, 5).parent(gui);
}

function handleFile(file) {
  if (file.type === 'image') {
    img = loadImage(file.data);
  }
}

function draw() {
  background(0, 20);
  let vol = mic.getLevel();
  let diam = map(vol, 0, 0.1, 10, 400) * sliderSens.value();

  translate(width/2, height/2);
  
  if (img) {
    imageMode(CENTER);
    image(img, 0, 0, diam, diam);
  } else {
    fill(0, 255, 200);
    noStroke();
    ellipse(0, 0, diam);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}