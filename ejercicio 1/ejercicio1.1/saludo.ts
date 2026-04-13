function saludar(): void {
    let nombre = (document.getElementById("nombre") as HTMLInputElement).value;

    let mensaje = "Hola, " + nombre;

    document.getElementById("resultado")!.innerText = mensaje;
}