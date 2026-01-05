hummingbird.startHummingbird()
hummingbird.setTriLED(
TwoPort.One,
100,
2,
0
)
basic.forever(function () {
    hummingbird.startHummingbird()
})
