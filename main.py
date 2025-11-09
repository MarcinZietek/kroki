def on_button_pressed_a():
    basic.clear_screen()
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_gesture_shake():
    global counter
    counter += 1
    basic.show_string("" + str((counter)))
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

counter = 0
counter = 0