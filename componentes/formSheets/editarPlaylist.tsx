import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedTextInput from "@/componentes/basicos/ThemedTextInput";
import ThemedView from "@/componentes/basicos/ThemedView";
import { Tipografias } from "@/constantes/tipografias";
import { PlaylistTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import CarregandoCentralizado from "../CarregandoCentralizado";

const mkPlaylist: PlaylistTipo = {
    id: 2,
    nome: `Playlist 2`,
    capa: Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri,
    numMusicas: 6,
    totalDuracao: 123,
    nomeDispositivo: "Local",
};

interface FormSheetEditarPlaylistProps {
    playlistId: number;
    fecharFn: () => void;
}

export default function FormSheetEditarPlaylist({ playlistId, fecharFn }: FormSheetEditarPlaylistProps) {
    const { temaAtivo } = useAppContext();

    const [playlist, setPlaylist] = useState<PlaylistTipo>();
    const [nomePlaylist, setNomePlaylist] = useState<string>("");

    useEffect(() => {
        if (playlistId) {
            setPlaylist(mkPlaylist);
            setNomePlaylist(mkPlaylist.nome);
        }
    }, [playlistId]);

    const onPressFecharHandler = () => {
        fecharFn();
    };
    const onPressSalvarHandler = () => {
        fecharFn();
    };

    return (
        <ThemedView style={styles.pageContainer}>
            <View style={styles.tituloCont}>
                <ThemedText style={[Tipografias.listaHeaderApp, styles.tituloModal]}>
                    Editar nome da playlist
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

            {playlist ? (
                <View style={styles.modalCont}>
                    <ThemedTextInput
                        style={[Tipografias.texto14, styles.inputText]}
                        value={nomePlaylist}
                        onChangeText={setNomePlaylist}
                    />
                    <ThemedPressable style={styles.btnSalvar} onPress={onPressSalvarHandler}>
                        <ThemedText style={[Tipografias.botaoTituloApp, styles.btnSalvarTitulo]}>Salvar</ThemedText>
                    </ThemedPressable>
                </View>
            ) : (
                <CarregandoCentralizado />
            )}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        height: 184,
        width: "100%",
        backgroundColor: "painel.background",
    },
    tituloCont: {
        flexDirection: "row",
        height: 48,
        alignItems: "center",
        justifyContent: "space-between",
    },
    tituloModal: {
        color: "texto.primario",
        paddingLeft: 16,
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
    btnSalvarTitulo: {
        color: "texto.primario",
    },
});
