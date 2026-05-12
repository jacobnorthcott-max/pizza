game.splash("let's find out of much it cost to make a pizza ")
labour = game.ask_for_number("what is the cost for labour $")
Rent = game.ask_for_number("the fee for rent is $")
Materials = game.ask_for_number("what is the cost of materials")
inches = game.ask_for_number("how many inches is your pizza ")
Tax = 1.13
Cost = (labour + Rent + Materials * inches) * Tax
game.splash("the cost of your pizza is " + str(Cost) + "")