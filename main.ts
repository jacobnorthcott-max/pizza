game.splash("let's find out of much it cost to make a pizza ")
let labour = game.askForNumber("what is the cost for labour $")
let Rent = game.askForNumber("the fee for rent is $")
let Materials = game.askForNumber("what is the cost of materials")
let inches = game.askForNumber("how many inches is your pizza ")
let Tax = 1.13
let Cost = (labour + Rent + Materials * inches) * Tax
game.splash("the cost of your pizza is " + Cost + "")
