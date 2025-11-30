/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Sami Osman
 * Created on: Nov 2025
*/


const servo1 = robotbit.Servos.S1

basic.clearScreen()
basic.showIcon(IconNames.Happy)

// Move to 0 degrees when A is pressed
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    basic.showString("0")
    robotbit.Servo(servo1, 0)
    basic.showIcon(IconNames.SmallSquare)
})

// Move to 180 degrees when B is pressed
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    basic.showString("180")
    robotbit.Servo(servo1, 180)
    basic.showIcon(IconNames.SmallSquare)
})
