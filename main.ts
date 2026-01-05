hummingbird.startHummingbird()
hummingbird.setTriLED(
TwoPort.One,
100,
2,
4
)
basic.forever(function () {
    hummingbird.startHummingbird()
})
