import { TemaTipo } from "@/constantes/cores";
import { StyleSheet } from "react-native";
import { getCaminho, parseToken, transformaArrayEstilo, transformaEstilo } from "./StyleSheetHelpers";

const estiloOriginal = StyleSheet.create({
    itemAlbum: {
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "row",
        height: 60,
        paddingHorizontal: 16,
        backgroundColor: "lista.item.background.transparente",
        alignItems: "center",
    },

    itemAlbumCapaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
    },

    itemAlbumNome: {
        position: "relative",
        color: "nav.item.background.ativo",
    },

    itemAlbumBg: {
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
        borderRadius: 4,
        backgroundColor: "primaria",
        zIndex: 0,
        alignItems: "center",
        justifyContent: "center",
    },
});

const estiloEsperado = StyleSheet.create({
    itemAlbum: {
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "row",
        height: 60,
        paddingHorizontal: 16,
        backgroundColor: "transparent",
        alignItems: "center",
    },

    itemAlbumCapaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
    },

    itemAlbumNome: {
        position: "relative",
        color: "rgba(0, 172, 187, 0.45)",
    },

    itemAlbumBg: {
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
        borderRadius: 4,
        backgroundColor: "#00717b",
        zIndex: 0,
        alignItems: "center",
        justifyContent: "center",
    },
});

const TemaTeste = {
    nav: {
        item: {
            background: {
                ativo: {
                    $value: "rgba(0, 172, 187, 0.45)",
                    $type: "color",
                    $description: "",
                },
            },
        },
    },
    primaria: {
        $value: "#00717b",
        $type: "color",
        $description: "",
    },
    lista: {
        item: {
            background: {
                transparente: {
                    $value: "transparent",
                    $type: "color",
                    $description: "",
                },
            },
        },
    },
};

describe("Teste unitário :: StyleSheetHelpers", () => {
    it("Testa se o caminho encontrado é correto", async () => {
        let obj = getCaminho(TemaTeste, "lista.item.background.transparente");
        expect(obj).toStrictEqual({
            $value: "transparent",
            $type: "color",
            $description: "",
        });

        let obj2 = getCaminho(TemaTeste, "nav.item.background.ativo");
        expect(obj2).toStrictEqual({
            $value: "rgba(0, 172, 187, 0.45)",
            $type: "color",
            $description: "",
        });

        let obj3 = getCaminho(TemaTeste, "primaria");
        expect(obj3).toStrictEqual({
            $value: "#00717b",
            $type: "color",
            $description: "",
        });
    });

    it("Testa se o caminho errado retorna undefined", async () => {
        let obj1 = getCaminho(TemaTeste, "");
        expect(obj1).toBeUndefined();

        let obj2 = getCaminho(null, "primaria");
        expect(obj2).toBeUndefined();

        let obj3 = getCaminho(undefined, "");
        expect(obj3).toBeUndefined();
    });

    it("Testa se a cor é retornada dado o token", async () => {
        const cor1 = parseToken(TemaTeste as unknown as TemaTipo, "lista.item.background.transparente");
        expect(cor1).toBe("transparent");

        const cor2 = parseToken(TemaTeste as unknown as TemaTipo, "primaria");
        expect(cor2).toBe("#00717b");
    });

    it("Transforma um estilo", async () => {
        const estilo = transformaEstilo(estiloOriginal, TemaTeste as unknown as TemaTipo);
        expect(estilo).toStrictEqual(estiloEsperado);
    });

    it("Transforma uma lista de estilos", async () => {
        const estilo = transformaArrayEstilo([estiloOriginal, estiloOriginal], TemaTeste as unknown as TemaTipo);
        expect(estilo).toStrictEqual([estiloEsperado, estiloEsperado]);
    });
});
