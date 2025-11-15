import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedTextInput from "@/componentes/basicos/ThemedTextInput";
import ThemedView from "@/componentes/basicos/ThemedView";
import { Tipografias } from "@/constantes/tipografias";
import { PlaylistTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { Image, StyleSheet, View } from "react-native";

const mkPlaylist: PlaylistTipo = {
    id: 2,
    nome: `Playlist 2`,
    capa: Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri,
    numMusicas: 6,
    totalDuracao: 123,
    nomeDispositivo: "Local",
};

export default function ModalEditarPlaylist() {
    const { temaAtivo } = useAppContext();
    const route = useRoute();

    const [playlist, setPlaylist] = useState<PlaylistTipo>();
    const [nomePlaylist, setNomePlaylist] = useState<string>("");

    useEffect(() => {
        if ((route?.params as any)?.playlistId) {
            setPlaylist(mkPlaylist);
            setNomePlaylist(mkPlaylist.nome);
        }
    }, [route]);

    //console.log('keyboardHeight',keyboardHeight)

    return (
        <ThemedView style={styles.pageContainer}>
            <View style={styles.dragIndContainer}>
                <ThemedView style={styles.dragInd} />
            </View>
            <ThemedText style={[Tipografias.listaHeaderApp, styles.tituloModal]}>
                Editar nome da playlist
            </ThemedText>

            {/* <Button onPress={() => navigation.goBack()} title="Dismiss" /> */}
            {playlist ? (
                <View style={styles.modalCont}>
                    <View style={styles.separadorCont}>
                        <ThemedView style={styles.separador} />
                    </View>
                    <ThemedTextInput
                        style={[Tipografias.texto14, styles.inputText]}
                        value={nomePlaylist}
                        onChangeText={setNomePlaylist}
                    />

                    <ThemedPressable rippleRadius={5} style={styles.btnSalvar}>
                        <ThemedText style={[Tipografias.botaoTituloApp, styles.btnSalvarTitulo]}>Salvar</ThemedText>
                    </ThemedPressable>
                </View>
            ) : (
                <View>{/* Carregamento*/}</View>
            )}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        height: 184,
        width: '100%',
        backgroundColor: "painel.background",
    },
    dragIndContainer: {
        height: 27,
        alignItems: "center",
        justifyContent: "center",
    },
    indicadorCentro: {
        flexDirection: "row",
        height: 8,
        gap: 4,
    },
    dragInd: {
        width: 43,
        height: 6,
        backgroundColor: "texto.primario",
        borderRadius: 3,
    },
    tituloModal: {
        color: "texto.primario",
        paddingHorizontal: 16,
    },
    modalCont: {
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        paddingHorizontal: 16,
    },
    separadorCont: {
        paddingBottom: 16,
        paddingTop: 8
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
