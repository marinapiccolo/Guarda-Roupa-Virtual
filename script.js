const camisalist = [
  "assets/camisas/1.jpg",
  "assets/camisas/2.jpg",
  "assets/camisas/3.jpg",
  "assets/camisas/4.jpg",
  "assets/camisas/5.jpg",
  "assets/camisas/6.jpg",
  "assets/camisas/7.jpg",
  "assets/camisas/8.jpg",
  "assets/camisas/9.jpg",
  "assets/camisas/10.jpg",
  "assets/camisas/11.jpg",
  "assets/camisas/12.jpg",
  "assets/camisas/13.jpg",
];

const calcaslist = [
  "assets/calcas/1.jpg",
  "assets/calcas/2.jpg",
  "assets/calcas/3.jpg",
  "assets/calcas/4.jpg",
  "assets/calcas/5.jpg",
  "assets/calcas/6.jpg",
];

const tenislist = [
  "assets/tenis/1.jpg",
  "assets/tenis/2.jpg",
  "assets/tenis/3.jpg",
  "assets/tenis/4.jpg",
  "assets/tenis/5.jpg",
];

const acessorioslist = [
  "assets/acessorios/1.jpg",
  "assets/acessorios/2.jpg",
  "assets/acessorios/3.jpg",
  "assets/acessorios/4.jpg",
  "assets/acessorios/5.jpg",
  "assets/acessorios/6.jpg",
  "assets/acessorios/7.jpg",
  "assets/acessorios/8.jpg",
  "assets/acessorios/9.jpg",
  "assets/acessorios/10.jpg",
];


let iCamisa = 0, iCalca = 0, iTenis = 0;
let iAcessorio = 0;

const elCamisa = document.getElementById("camisa");
const elCalca  = document.getElementById("calca");
const elTenis  = document.getElementById("tenis");

const prevCamisa = document.getElementById("prev-camisa");
const prevCalca  = document.getElementById("prev-calca");
const prevTenis  = document.getElementById("prev-tenis");

const elAcessorio = document.getElementById("acessorio");
const prevAcessorio = document.getElementById("prev-acessorio");


function trocarCamisa(d){
  iCamisa = (iCamisa + d + camisalist.length) % camisalist.length;
  elCamisa.src = camisalist[iCamisa];
  prevCamisa.src = camisalist[iCamisa];
}

function trocarCalca(d){
  iCalca = (iCalca + d + calcaslist.length) % calcaslist.length;
  elCalca.src = calcaslist[iCalca];
  prevCalca.src = calcaslist[iCalca];
}

function trocarTenis(d){
  iTenis = (iTenis + d + tenislist.length) % tenislist.length;
  elTenis.src = tenislist[iTenis];
  prevTenis.src = tenislist[iTenis];
}

function trocarAcessorio(d){
  iAcessorio = (iAcessorio + d + acessorioslist.length) % acessorioslist.length;
  elAcessorio.src = acessorioslist[iAcessorio];
  prevAcessorio.src = acessorioslist[iAcessorio];
}

elCamisa.src = camisalist[iCamisa];
elCalca.src = calcaslist[iCalca];
elTenis.src = tenislist[iTenis];

prevCamisa.src = camisalist[iCamisa];
prevCalca.src = calcaslist[iCalca];
prevTenis.src = tenislist[iTenis];

elAcessorio.src = acessorioslist[iAcessorio];
prevAcessorio.src = acessorioslist[iAcessorio];
