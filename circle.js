function calcCircle() {
    let r = parseFloat(document.getElementById("R").value);
    if (isNaN(r) || r <= 0) {
        document.getElementById("resultCircle").innerHTML = "Введіть коректний радіус!";
        return;
    }
    let d = 2 * r;
    let S = Math.PI * r **2;
    let O = 2 * Math.PI * r;

    document.getElementById("resultCircle").innerHTML =
                "Діаметр d = " + d.toFixed(2) + " см<br>" +
        "Площа круга S = " + S.toFixed(2) + " см²<br>" +
        "Довжина кола O = " + O.toFixed(2) + " см";
}