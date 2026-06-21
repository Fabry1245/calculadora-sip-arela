function calcular() {

    let venta = parseFloat(document.getElementById("venta").value) || 0;
    let credito = parseFloat(document.getElementById("credito").value) || 0;
    let qr = parseFloat(document.getElementById("qr").value) || 0;
    let debito = parseFloat(document.getElementById("debito").value) || 0;

    if (venta <= 0) {
        alert("Ingrese una venta neta válida");
        document.getElementById("venta").focus();
        return;
    }

    let totalSip = credito + qr + debito;

    let porcentaje = (totalSip / venta) * 100;

    document.getElementById("porcentaje").innerHTML =
        porcentaje.toFixed(2) + "%";
}


function limpiar() {

    document.getElementById("venta").value = "";
    document.getElementById("credito").value = "";
    document.getElementById("qr").value = "";
    document.getElementById("debito").value = "";

    document.getElementById("porcentaje").innerHTML = "0.00%";

    document.getElementById("venta").focus();

}