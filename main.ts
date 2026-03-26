import prompt from "prompt-sync";

const teclado = ();

const mesa: Mesa = new Mesa();

while (true) {
  console.log("\n SISTEMA DE RESERVA");
  console.log("1. Reservar mesa");
  console.log("2. Ver reserva");
  console.log("3. Cancelar reserva");

  const escolha = +teclado("Digite a opção: ");

  switch (escolha) {
    case 1:
      const numero = +teclado("Número da mesa: ");
      const nome = teclado("Nome do cliente: ");

      mesa.numero = numero;
      mesa.reservar(nome);

      console.log(" Mesa reservada!");
      break;

    case 2:
      console.table(mesa);
      break;

    case 3:
      mesa.cancelar();
      console.log("Reserva cancelada!");
      break;

    default:
      console.log("Opção inválida!");
      break;
  }
}