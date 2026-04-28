let sliderTamanho;
let seletorCor;

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent('canvas-container');
  
  // Criação da GUI
  let gui = select('#gui-container');
  
  createP('Tamanho do Pincel:').parent(gui);
  sliderTamanho = createSlider(5, 100, 20).parent(gui);
  
  createP('Cor de Fundo:').parent(gui);
  seletorCor = createColorPicker('#1a1a1a').parent(gui);
  
  background(seletorCor.value());
}

function draw() {
  background(seletorCor.value() + '10'); // Efeito de rasto (alpha)

  if (mouseIsPressed) {
    noStroke();
    fill(random(255), 150, 255, 150);
    ellipse(mouseX, mouseY, sliderTamanho.value());
  }
}

function keyPressed() {
  if (key === 'c' || key === 'C') {
    background(seletorCor.value());
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}