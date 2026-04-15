function calcRectangle() {
    let a = parseFloat(document.getElementById("Ra").value);
    let b = parseFloat(document.getElementById("Rb").value);
    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        document.getElementById("resultRectangle").innerHTML = "Введіть коректні сторони!";
        return;
    }

    let S = a * b;
    let P = 2 * (a + b);
    let d = Math.sqrt(a **2 + b **2);

    let alpha = 2 * Math.atan(a / b) * 180 / Math.PI; // гострий кут
    let beta  = 2 * Math.atan(b / a) * 180 / Math.PI; // тупий кут

    document.getElementById("resultRectangle").innerHTML =
        "Площа S = " + S.toFixed(2) + " см²<br>" +
        "Периметр P = " + P.toFixed(2) + " см<br>" +
        "Діагональ d = " + d.toFixed(2) + " см<br>" +
        "Гострий кут α = " + alpha.toFixed(2) + "°<br>" +
        "Тупий кут β = " + beta.toFixed(2) + "°";
}