hummingbird.startHummingbird()
hummingbird.setTriLED(
TwoPort.One,
100,
0,
0
)
basic.forever(function () {
    hummingbird.startHummingbird()
})
