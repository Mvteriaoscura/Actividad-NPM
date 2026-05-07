
import chalk from "chalk";
import dayjs from "dayjs";

//fecha y hora actual y formateada
const now = dayjs().format("DD-MM-YYYY HH:mm:ss");
console.log(now);

//mensaje de bienvenida
const welcomeMessage = chalk.green("¡Bienvenido a mi aplicación ");
console.log(welcomeMessage);

//mensaje amarillo con fecha  y hora actual
const dateMessage = chalk.yellow(`La fecha y hora actual es: ${now}`);
console.log(dateMessage);