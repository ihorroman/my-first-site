function calcTriangle() {
    let a = parseFloat(document.getElementById("Ta").value);
    let b = parseFloat(document.getElementById("Tb").value);
    let c = parseFloat(document.getElementById("Tc").value);

    if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
        document.getElementById("resultTriangle").innerHTML = "Введіть коректні сторони!";
        return;
    }

    if (a + b <= c || a + c <= b || b + c <= a) {
        document.getElementById("resultTriangle").innerHTML = "Трикутника з такими сторонами не існує!";
        return;
    }

    let P = a + b + c;
    let p = P / 2;
    let S = Math.sqrt(p * (p - a) * (p - b) * (p - c));
    let r = Math.sqrt(((p - a) * (p - b) * (p - c)) / p);
    let R = (a * b * c) / (4 * Math.sqrt(p * (p - a) * (p - b) * (p - c)));

    document.getElementById("resultTriangle").innerHTML =
        "Площа S = " + S.toFixed(2) + " см²<br>" +
        "Периметр P = " + P.toFixed(2) + " см<br>" +
        "Радіус вписаного кола r = " + r.toFixed(2) + " см<br>" +
        "Радіус описаного кола R = " + R.toFixed(2) + " см";
}