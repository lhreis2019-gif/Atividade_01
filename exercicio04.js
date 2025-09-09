function calcularVolumePiramide(base, altura) {
  
  const volume = (1/3) * base * altura;
  return volume;
}

const baseDaPiramide = 10; 
const alturaDaPiramide = 6; 

const volume = calcularVolumePiramide(baseDaPiramide, alturaDaPiramide);
console.log("O volume da pirâmide é:", volume);