// Ejercicio: Lista de Compras

var myShopList = [["arroz", 2], ["aceite", 1], ["cebolla", 5], ["pan", 10]]
console.log(`**\n** primer elemento añadido: ${myShopList[0][0]} (cantidad: ${myShopList[0][1]})\n** último elemento añadido: ${myShopList[myShopList.length - 1][0]} (cantidad: ${myShopList[myShopList.length - 1][1]})`)

// Ejercicio: Próximo en la fila

var myTurnArray = [ 1, 2, 3];
function myNext() {
    console.log(`**\n** ...avanzando en la fila`);
    myMessage = myTurnArray.shift();
    console.log(`** atendiendo al turno: ${myMessage}`);
    var myNewTurn = myTurnArray[myTurnArray.length - 1] + 1;
    myTurnArray.push(myNewTurn);
    console.log(`** turnos siguientes: ${myTurnArray}`)
}

myNext(); myNext();