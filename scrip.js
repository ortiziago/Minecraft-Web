const ball = document.getElementById("ball");
const escada = document.getElementById("escada");

let posX = 0;
let rotate = 0;

let posY = 0;
let velocidadeY = 0;
let gravidade = 0.3;
let forcaPulo = -10;
let velocidadeEscada = 2;

let noChao = true;
let naEscada = false;
let podeAndar = true;

const teclas = {
  top: false,
  left: false,
  right: false,
  space: false,
  bottom: false,
};

window.addEventListener("keydown", (e) => {
  if (e.code === "KeyW") teclas.top = true;
  if (e.code === "KeyD") teclas.left = true;
  if (e.code === "KeyA") teclas.right = true;
  if (e.code === "Space") teclas.space = true;
  if (e.code === "KeyS") teclas.bottom = true;
});

window.addEventListener("keyup", (e) => {
  if (e.code === "KeyW") teclas.top = false;
  if (e.code === "KeyD") teclas.left = false;
  if (e.code === "KeyA") teclas.right = false;
  if (e.code === "Space") teclas.space = false;
  if (e.code === "KeyS") teclas.bottom = false;
});

function movimento() {
  const larguraTela = window.innerWidth;
  const posCalculada = larguraTela / 500;

  let areaEscada = escada.getBoundingClientRect();
  let areaBall = ball.getBoundingClientRect();
  const estaNaEscada =
    areaBall.left >= areaEscada.left && areaBall.right <= areaEscada.right;

  if (teclas.left && podeAndar) {
    posX += posCalculada;
    rotate += 3;

    if (posX > larguraTela) {
      d;
      posX = -20;
    }
  }

  if (teclas.right && podeAndar) {
    posX -= posCalculada;
    rotate -= 3;

    if (posX < -20) {
      posX = larguraTela + 20;
    }
  }

  if (teclas.space && noChao && !naEscada) {
    velocidadeY = forcaPulo;
    noChao = false;
  }

  if (!noChao) {
    velocidadeY += gravidade;
    posY += velocidadeY;

    if (posY > 0) {
      posY = 0;
      velocidadeY = 0;
      noChao = true;
    }
  }

  if (estaNaEscada && teclas.bottom) {
    posY += velocidadeEscada;
    naEscada = true;
    podeAndar = false;
    if (posY >= 200) {
      posY = 200;
      podeAndar = true;
    }
  }

  if (estaNaEscada && teclas.top) {
    posY -= velocidadeEscada;
    if (posY <= 0) {
      posY = 0;
      naEscada = false;
      podeAndar = true;
    }
  }

  ball.style.transform = `translate(${posX}px, calc(-50% + ${posY}px)) rotate(${rotate}deg)`;
  requestAnimationFrame(movimento);
}

requestAnimationFrame(movimento);
