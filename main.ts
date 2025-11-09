input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    counter = 0
})
input.onButtonPressed(Button.B, function () {
    basic.showString("Pauza")
})
input.onGesture(Gesture.Shake, function () {
    counter += 1
    basic.showString("" + (counter))
})
let counter = 0
counter = 0
