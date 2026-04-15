function calcSquare() {
    let a = parseFloat(document.getElementById("A").value);
    if (isNaN(a) || a <= 0) {
        document.getElementById("resultSquare").innerHTML = "Введіть коректну сторону!";
        return;
    }
    let S = a **2;
    let P = 4 * a;
    let d = a * Math.sqrt(2);
    let r = a / 2; // радіус вписаного
    let R = a * Math.sqrt(2) / 2; // радіус описаного

    document.getElementById("resultSquare").innerHTML =
        "Площа S = " + S.toFixed(2) + " см²<br>" +
        "Периметр P = " + P.toFixed(2) + " см<br>" +
        "Діагональ d = " + d.toFixed(2) + " см<br>" +
        "Радіус вписаного кола r = " + r.toFixed(2) + " см<br>" +
        "Радіус описаного кола R = " + R.toFixed(2) + " см";
}