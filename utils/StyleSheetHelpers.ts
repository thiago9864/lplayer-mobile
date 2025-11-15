import { TemaTipo } from "@/constantes/cores";
import { TemaGlobal } from "@/constantes/tokens/Global";
import { ColorValue, StyleSheet } from "react-native";

export function getCaminho(objeto: any, caminho: string) {
    if (!objeto || !caminho) {
        return undefined;
    }
    let tempObj: any = JSON.parse(JSON.stringify(objeto));
    let partes = caminho.split(".");
    for (const p of partes) {
        if (!tempObj[p.trim()]) {
            return undefined;
        } else {
            tempObj = tempObj[p.trim()];
        }
    }
    return tempObj;
}

const coresComNome = ["transparent"];

export function parseToken(tema: TemaTipo, token: string): ColorValue | undefined {
    if (coresComNome.includes(token.trim())) {
        // Não faz parser se for uma cor nomeada da lista
        return token;
    }

    if (token.includes("#")) {
        // Não faz parser se for uma cor hardcoded
        return token;
    }

    // Busca token no tema global
    let tempCor = getCaminho(TemaGlobal, token.trim());

    if (!tempCor) {
        // Busca token no tema escolhido
        tempCor = getCaminho(tema, token.trim());
    }

    if (tempCor && tempCor["$value"]) {
        if (tempCor["$value"].includes("{")) {
            // Muda pra busca do token referenciado
            return parseToken(tema, tempCor["$value"].replace("{", "").replace("}", ""));
        }
        // Retorna valor se o objeto for válido
        return tempCor["$value"];
    } else {
        console.error("token", token, "não encontrado");
    }

    return undefined;
}

export function parseTokenParaString(tema: TemaTipo, token: string): string | undefined {
    const cor = parseToken(tema, token);
    if (cor) {
        return String(cor);
    }
    return undefined;
}

export function transformaEstilo<T>(style: T, tema: TemaTipo): T | undefined {
    if (!style) {
        return undefined;
    }
    let newStyle: any = JSON.parse(JSON.stringify(style));

    for (const styleKey of Object.keys(style as any)) {
        if (typeof newStyle[styleKey] === "object") {
            newStyle[styleKey] = transformaEstilo<T>(newStyle[styleKey], tema);
            continue;
        }
        if (styleKey.toLowerCase().includes("color")) {
            if (!styleKey.includes("#")) {
                const cor = parseToken(tema, newStyle[styleKey]);
                if (cor) {
                    newStyle[styleKey] = cor;
                }
            }
        }
    }

    return StyleSheet.create(newStyle);
}

// export function transformaEstilo<T>(style: T, tema: TemaTipo): T {
//     let newStyle: any = JSON.parse(JSON.stringify(style));

//     for (const styleKey of Object.keys(style as any)) {
//         const estilo = (style as any)[styleKey];
//         if (typeof estilo !== "object") {
//             continue;
//         }
//         console.log("estilo", estilo);
//         console.log("Object.keys(estilo)", Object.keys(estilo));

//         for (const propertyKey of Object.keys(estilo)) {
//             if (propertyKey.toLowerCase().includes("color")) {
//                 if (!propertyKey.includes("#")) {
//                     const cor = parseToken(tema, estilo[propertyKey]);
//                     console.log("cor", cor);
//                     if (cor) {
//                         newStyle[styleKey][propertyKey] = cor;
//                     }
//                 }
//             }
//         }
//     }

//     return StyleSheet.create(newStyle);
// }

export function transformaArrayEstilo<T>(styles: T[], tema: TemaTipo): (T | undefined)[] {
    if (styles.length === 0) {
        return [];
    }

    let newStyleArr: (T | undefined)[] = new Array(styles.length);

    for (let i = 0; i < styles.length; i++) {
        newStyleArr[i] = transformaEstilo<T>(styles[i], tema);
    }

    return newStyleArr;
}
