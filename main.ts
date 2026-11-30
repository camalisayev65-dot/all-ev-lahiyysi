let temp = 0
I2C_LCD1602.LcdInit(0)
// LCD monitor 
// və tempuratur
basic.forever(function () {
    I2C_LCD1602.on()
    temp = Math.round(pins.analogReadPin(AnalogReadWritePin.P1) - 32 * (5 + 9))
    I2C_LCD1602.ShowString("temp col", 0, 0)
    I2C_LCD1602.ShowNumber(temp, 11, 0)
    I2C_LCD1602.ShowString("temp ic", 1, 0)
    I2C_LCD1602.ShowNumber(input.temperature(), 11, 1)
})
// Hərəkət və işıq
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P7) == 1) {
        pins.digitalWritePin(DigitalPin.P8, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P8, 0)
    }
})
// yangin sensoru və
// xəbərdalıq siqnalı
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        pins.digitalWritePin(DigitalPin.P5, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P5, 0)
    }
})
// Foto rezistor və led
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P0) > 10) {
        pins.digitalWritePin(DigitalPin.P11, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P11, 0)
    }
})
// yangin sensoru və
// xəbərdalıq siqnalı
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P0) > 800) {
        pins.digitalWritePin(DigitalPin.P15, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P15, 0)
    }
})
