import { Tipografias } from "@/constantes/tipografias";
import { ArtistaTipo } from "@/constantes/tipos";
import { Image, StyleSheet, View } from "react-native";
import ThemedPressable from "../basicos/ThemedPressable";
import ThemedText from "../basicos/ThemedText";
import ThemedView from "../basicos/ThemedView";

interface ItemArtistaProps {
    artista: ArtistaTipo;
    selecionado: boolean;
    largura: number;
    onPressArtista: (artista: ArtistaTipo, redirecionar: boolean) => void;
}

export default function ItemArtista(props: ItemArtistaProps): React.JSX.Element {
    const onPressHandler = () => {
        props.onPressArtista(props.artista, false);
    };
    const onLongPressHandler = () => {
        props.onPressArtista(props.artista, true);
    };
    const dimStyle = { width: props.largura, height: props.largura };

    return (
        <ThemedView style={[styles.itemArtista, { width: props.largura }]}>
            <ThemedPressable style={styles.botao} onPress={onPressHandler} onLongPress={onLongPressHandler} />
            {props.selecionado ? <ThemedView style={styles.itemSelecionado} /> : null}

            {/* Album/CapaArtista */}

            <ThemedView style={[styles.capaArtistaCont, dimStyle]}>
                {props.artista.capa ? (
                    <Image
                        source={{ uri: props.artista.capa }}
                        style={dimStyle}
                        resizeMode="contain"
                        width={props.largura}
                        height={props.largura}
                    />
                ) : (
                    <Image
                        source={require("@/assets/images/album_sem_capa.png")}
                        style={dimStyle}
                        resizeMode="contain"
                        width={props.largura}
                        height={props.largura}
                    />
                )}
            </ThemedView>

            {/* Nome do artista*/}

            <View style={styles.artistaCont}>
                <ThemedText style={[Tipografias.texto14App, styles.nomeArtista]}>{props.artista.nome}</ThemedText>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    itemArtista: {
        //flex: 1,
        position: "relative",
        flexDirection: "column",
        backgroundColor: "lista.secao.fundo",
        alignItems: "center",
        borderRadius: 6,
        overflow: "hidden",
        padding: 0,
    },

    itemSelecionado: {
        position: "absolute",
        zIndex: 10,
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        borderColor: "primaria",
        borderWidth: 4,
    },

    botao: {
        position: "absolute",
        zIndex: 15,
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
    },

    capaArtistaCont: {
        position: "relative",
        flexDirection: "column",
    },

    artistaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        //height: 27,
        padding: 6,
        alignItems: "center",
        justifyContent: "center",
    },

    nomeArtista: {
        position: "relative",
        display: "flex",
        justifyContent: "center",
        color: "texto.primario",
    },
});
