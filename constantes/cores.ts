import { TemaClaro } from "./tokens/Claro";
import { TemaEscuro } from "./tokens/Escuro";
import { TemaGlobal } from "./tokens/Global";

export type TemaTipo = typeof TemaClaro | typeof TemaEscuro | typeof TemaGlobal;

export const temasLista = [
    {
        nome: "Escuro",
        tema: TemaEscuro,
    },
    {
        nome: "Claro",
        tema: TemaClaro,
    },
];
