document.writeln("<h1>Clase 2: Bucles en js</h1>");
document.writeln("FUNCION FOR")
for(let i=1; i<=23; i++){
    document.writeln("Hola #" +i+"<br>");
}
document.writeln("<br> JUAN 23 VECES <br>")
for(let i=1; i<=23;i++){
    document.writeln("Juan #" +i+"<br>");
}
document.writeln("<br><strong>Números de dos cifras en una línea:</strong><br>");
let numeros = "";
for(let i = 10; i <= 99; i++) {
    numeros += i + " ";
}
document.writeln(numeros + "<br>");

document.writeln("<br><strong>Números pares menores a 100 :</strong><br>");
let pares = "";
for(let i = 0; i < 100; i += 2) {
    pares += i + " ";
}
document.writeln(pares + "<br>");

document.writeln("<br><strong>Números impares menores a 100:</strong><br>");
let imparesConCero = "0 ";
for(let i = 1; i < 100; i += 2) {
    imparesConCero += i + " ";
}
document.writeln(imparesConCero + "<br>");

document.writeln("<br><strong>Números del 0 al 50 con paridad:</strong><br>");
let numerosParidad = "";
for(let i =1; i<= 50;i=i+1) {
    if(i%2==0) {
        document.write( i+" par<br>");
        
    }else{
       document.write( i+" impar<br>");
    }
}
document.writeln("<br>Ejercicio integrador<br>")
document.writeln("10 Primeros multiplos<br>")
let number = parseInt(prompt("Ingrese el numero: "))
document.writeln("El numero elegido es: " +number+"<br>")
for (let i=0; i<=10; i=i+1){
    document.write(i*number +"<br>");
}
