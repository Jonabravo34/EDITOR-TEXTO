class textoeditor{
    contar_palabras(frase){
        let c=0
for (let i=0 ; i < frase.length ; i++){
if (i==0 || (frase[i] == " " && frase[i+1]!==" " && frase[i+1]!=="\n")||(frase[i]=="\n")){
c++
}
}
return c
    }
    contar_signos(frase){
        let c=0
        const signos=[",",";",":","!","?","¿","¡","."]
    for (let i = 0 ; i < frase.length ; i++ ){
        if (signos.includes(frase[i])){
c++
        }    
    }
    return c
    }
    contarVocales(frase){
        let c=0
        const vocales=["a","e","i","o","u"]
        for (let i = 0 ; i < frase.length ; i++){
            if (vocales.includes(frase[i].toLowerCase())){
                c++
            }
        }
        return c
    }
    contarConsonantes(frase){
        let c=0
        const consonantes=["b","c","d","f","g","h","j","k","m","n","ñ","p", "q", "r", "s", "t", "v", "w", "x", "y", "z"]
        for (let i=0 ; i<frase.length;i++){
            if (consonantes.includes(frase[i].toLowerCase())){
                c++
            }
        }
        return c
    }
contarDigitos(frase){
    let c=0
    for (let i=0 ; i<frase.length;i++){
        if ((frase[i]>=0 || frase[i]<=9)&&frase[i]!==" " ){
            c++
        }
    }
    return c
}
contarMayuscula(frase){
    let c=0
    for (let i=0;i<frase.length ; i++){
        if ((i==0 && frase[i]>="A" && frase[i]<="Z") || (frase[i]==" " && frase[i+1]>="A" && frase[i+1]<="Z")||(frase[i]=="\n" && frase[i+1]>="A" && frase[i+1]<="Z"))
            c++
    }
    return c++
}
contarMinisculas(frase){
    let c=0
    for (let i=0 ; i<frase.length ;i++){
        if ((i==0 && frase[i]>="a"  && frase[i]<="z")|| (frase[i]=="\n" && frase[i+1]>="a" && frase[i+1]<="z")||(frase[i]==" "&& frase[i+1]>="a" && frase[i+1]<="z")){
            c++
        }
    
    }
    return c
}
contarParrafos(frase){
    let c=0
    for (let i=0 ; i<frase.length ; i++){
        if (i==0 ||(frase[i]=="\n" && frase[i+1]!=="\n")){
            c++
        }

    }
    return c
}
invertir(frase){
    let c=" "
    for (let i = frase.length-1 ; i>=0 ; i--){
    c=c+frase[i]
    }
    return c
}
contarcaracteres(frase){
    let c=0
    for (let i=0 ; i < frase.length ; i++){
    if(frase[i] == "\n"){
     c=c   
    }
    else c++
    }
return c
    
}
buscarpalabra(frase , texto){
    let arr = []
    let palabra = ""
    let v = " "
    for(let i=0;i<frase.length;i++){
        if (frase[i]==" " || frase[i]=="\n"){
            arr.push(palabra)
            palabra = ""
        } else if ((frase[i]!==" ")){
        palabra+=frase[i]
        }
        } 
        arr.push(palabra)
     for (let j=0 ; j < arr.length ; j++){
        if (arr[j]==texto){
            v="(" + texto +")"
            j = arr.length
        } else 
        v="("+ texto + ")" + " no"
    }
    return v
     }
buscarcaracter(frase,caracter){
    let c=0
    for (let i=0 ; i<frase.length ; i++){
        if (frase[i]==caracter){
c++
        }
            
    }
return c
    }
    posicion(frase){
        let r = ""
        for (let i=0 ; i<frase.length;i++){
            r += frase[i] + `(${i})`

        }
        return r
    }
    contarcaracterespar(frase){
        let c=0
        let v = ""
        for (let i=0 ; i<frase.length ; i++){
            if(i%2==0)
                c++
        }
        return c
    }
    contarcaracteresimpar(frase){
        let c=0
        let v = ""
        for (let i=0 ; i<frase.length ; i++){
            if(i%2!==0)
                c++
        }
        return c
    }
agregarinicio(frase,palabra){
    let c = palabra + " " + frase
    return c
    }
    agregarfinal(frase,palabra){
    let c = frase  + " " + palabra
    return c
}

}

    
    








function ejercicio1(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const obj = {texto}
    const resp = (ejer.contar_palabras(obj.texto))
 document.getElementById('resultado').innerHTML = resp + " palabra(s)"

}
function ejercicio2(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const obj = {texto}
    const resp = (ejer.contar_signos(obj.texto))
    document.getElementById('resultado').innerHTML = "Hay " + resp + " signos de puntacion." 

}
function ejercicio3(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const obj = {texto}
    const resp = (ejer.contarVocales(obj.texto))
    document.getElementById("resultado").innerHTML = "Hay " + resp + " Vocales en la frase"
}
function ejercicio4(){
      const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const obj = {texto}
    const resp = (ejer.contarConsonantes(obj.texto))
    document.getElementById("resultado").innerHTML = "Hay " + resp + " Consonantes en la frase"
}
function ejercicio5(){
    const ejer= new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const obj = {texto}
    const resp =(ejer.contarDigitos(obj.texto))
    document.getElementById('resultado').innerHTML = "Hay "+resp + " digitos"
}
function ejercicio6(){
    const ejer= new textoeditor()
        debugger
        const texto = document.getElementById("editorTexto").value
        const obj = {texto}
        const resp =(ejer.contarMayuscula(obj.texto))
        document.getElementById("resultado").innerHTML = "Hay " +resp+ " palabras que empiezan con mayuscula"
}
function ejercicio7(){
    const ejer= new textoeditor()
        debugger
        const texto = document.getElementById("editorTexto").value
        const obj = {texto}
        const resp =(ejer.contarMinisculas(obj.texto))
        document.getElementById("resultado").innerHTML = "Hay " +resp+ " palabras que empiezan con minusculas"
}
function ejercicio8(){
    const ejer= new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
        const obj = {texto}
        const resp =(ejer.contarParrafos(obj.texto))
        document.getElementById("resultado").innerHTML = "Hay " +resp+ " parrafos"
    
} function ejercicio9(){
    const ejer= new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
        const obj = {texto}
        const resp =(ejer.invertir(obj.texto))
        document.getElementById("resultado").innerHTML = resp

}
function ejercicio10(){
    const ejer = new textoeditor()
    const texto = document.getElementById("editorTexto").value
        const obj = {texto}
        const resp =(ejer.contarcaracteres(obj.texto))
        document.getElementById("resultado").innerHTML = "Hay " +resp+ " caracteres"

}
function ejercicio11(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const texto2 = document.getElementById("extra").value
    const obj = {texto , texto2}
    const resp = (ejer.buscarpalabra(obj.texto , obj.texto2))
    document.getElementById("resultado2").innerHTML = "La palabra " + resp + " existe en la frase"
} 
function ejercicio12(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const texto2 = document.getElementById("extra").value
    const obj = {texto , texto2}
    const resp = (ejer.buscarcaracter(obj.texto , obj.texto2))
    document.getElementById('resultado2').innerHTML = "El caracter " + obj.texto2 + " se encuentra "+resp +' veces'
}
function ejercicio13(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
        const obj = {texto}
        const resp1=(ejer.posicion(obj.texto))
        const resp =(ejer.contarcaracterespar(obj.texto))
        document.getElementById("resultado").innerHTML = resp1 +"\n"+"Hay " +resp+ " caracteres en posicion par"

}
function ejercicio14(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
        const obj = {texto}
        const resp1=(ejer.posicion(obj.texto))
        const resp =(ejer.contarcaracteresimpar(obj.texto))
        document.getElementById("resultado").innerHTML = resp1 + "\n" + "Hay " +resp+ " caracteres en posicion impar"
}
function ejercicio15(){
    const ejer = new textoeditor()
    debugger
    const texto = document.getElementById("editorTexto").value
    const texto2 = document.getElementById("extra").value
    const obj = {texto , texto2}
    const resp = (ejer.agregarinicio(obj.texto , obj.texto2))
    const resp1= (ejer.agregarfinal(obj.texto , obj.texto2))
    document.getElementById("resultado2").innerHTML = texto + "\n" + "Al inicio : " + resp + "\n" + "Al Final : " +resp1  
}