"""
Created by: Sami Osman
Created on: Nov 2025
This module is a Micro:bit MicroPython program
"""

from microbit import *
import machine

servo = machine.PWM(pin1)
servo.freq(50)

def set_angle(angle):
    duty = int((angle / 180) * 102 + 26)
    servo.duty(duty)

while True:
    if button_a.is_pressed():
        set_angle(0)     # One way on a
    if button_b.is_pressed():
        set_angle(180)   # Other way on b
