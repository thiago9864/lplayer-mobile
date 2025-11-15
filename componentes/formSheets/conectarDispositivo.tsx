import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedTextInput from "@/componentes/basicos/ThemedTextInput";
import ThemedView from "@/componentes/basicos/ThemedView";
import { Tipografias } from "@/constantes/tipografias";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import ThemedButton from "../basicos/ThemedButton";

interface FormSheetConectarDispositivoProps {
    fecharFn: () => void;
}

export default function FormSheetConectarDispositivo({ fecharFn }: FormSheetConectarDispositivoProps) {
    const { temaAtivo } = useAppContext();

    const [totalArquivos, setTotalArquivos] = useState<number>(0);
    const [arquivosSincronizados, setArquivosSincronizados] = useState<number>(0);
    const [codigo, setCodigo] = useState<string>("");
    const [sincronizando, setSincronizando] = useState<boolean>(false);

    useEffect(() => {
        setArquivosSincronizados(75);
        setTotalArquivos(200);
    }, []);

    const onPressFecharHandler = () => {
        fecharFn();
    };
    const onPressAcaoHandler = () => {
        if (!sincronizando) {
            // Sincronizar conteudo
            setSincronizando(true);
        } else {
            // Cancelar sincronização
            fecharFn();
        }
    };

    return (
        <ThemedView style={styles.pageContainer}>
            <View style={styles.tituloCont}>
                <ThemedText style={[Tipografias.listaHeaderApp, styles.tituloModal]}>
                    Digite o código de pareamento e toque em sincronizar
                </ThemedText>
                <ThemedPressable style={styles.btnFechar} onPress={onPressFecharHandler}>
                    <MaterialIcons
                        size={24}
                        style={{ color: parseToken(temaAtivo, "texto.primario") }}
                        name={"close"}
                    />
                </ThemedPressable>
            </View>

            <View style={styles.separadorCont}>
                <ThemedView style={styles.separador} />
            </View>

            {sincronizando ? (
                <View style={styles.modalCont}>
                    <View style={styles.barraProgCont}>
                        <ThemedText style={[Tipografias.listaItemApp, styles.txtProgresso]}>
                            Arquivos sincronizados: {arquivosSincronizados}
                        </ThemedText>
                        <ThemedView style={styles.progressoCont}>
                            <ThemedView style={styles.progressoInd} />
                        </ThemedView>
                    </View>
                    <ThemedButton
                        title="Cancelar"
                        color="botao.negacao.fundo"
                        pressedColor="botao.negacao.fundo"
                        titleColor="botao.titulo"
                        variant="filled"
                        fullWidth
                        onPress={onPressAcaoHandler}
                        style={styles.btnSalvar}
                    />
                </View>
            ) : (
                <View style={styles.modalCont}>
                    <ThemedTextInput
                        style={[Tipografias.texto14, styles.inputText]}
                        value={codigo}
                        onChangeText={setCodigo}
                    />
                    <ThemedButton
                        title="Sincronizar"
                        color="botao.default.fundo"
                        pressedColor="botao.default.fundo"
                        titleColor="botao.titulo"
                        variant="filled"
                        fullWidth
                        onPress={onPressAcaoHandler}
                        style={styles.btnSalvar}
                    />
                </View>
            )}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        height: 184,
        backgroundColor: "painel.background",
    },
    tituloCont: {
        flexDirection: "row",
        height: 48,
        alignItems: "center",
        justifyContent: "space-between",
    },
    tituloModal: {
        flexShrink: 1,
        color: "texto.primario",
        paddingLeft: 16,
        flexWrap: "wrap",
    },
    btnFechar: {
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    modalCont: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        paddingHorizontal: 16,
    },
    separadorCont: {
        paddingBottom: 16,
    },
    separador: {
        height: 1,
        width: "100%",
        backgroundColor: "lista.separador",
    },
    inputText: {
        color: "inputtext.cor",
        backgroundColor: "inputtext.fundo",
        borderColor: "inputtext.borda",
        borderWidth: 1,
        borderRadius: 5,
        lineHeight: 22,
        width: "100%",
    },
    btnSalvar: {
        height: 38,
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "botao.default.fundo",
        marginTop: 16,
    },
    barraProgCont: {
        height: 42,
        width: "100%",
        flexDirection: "column",
        //alignItems: "center",
        justifyContent: "center",
    },
    progressoCont: {
        height: 3,
        backgroundColor: "barrareproducao.progresso.fundo",
    },
    progressoInd: {
        width: "50%",
        height: 3,
        backgroundColor: "barrareproducao.progresso.indicador",
    },
    txtProgresso: {
        color: "texto.primario",
        paddingBottom: 4
    }
});
