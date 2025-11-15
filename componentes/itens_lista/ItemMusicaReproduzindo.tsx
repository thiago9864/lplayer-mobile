import { Tipografias } from "@/constantes/tipografias";
import { MusicaTipo } from "@/constantes/tipos";
import { Image, StyleSheet, View } from "react-native";
import ThemedText from "../basicos/ThemedText";
import ThemedView from "../basicos/ThemedView";

interface ItemMusicaReproduzindoProps {
    musica: MusicaTipo;
    largura: number;
}

export default function ItemMusicaReproduzindo(props: ItemMusicaReproduzindoProps): React.JSX.Element {
    return (
        <ThemedView style={[styles.itemMusicaReproduzindo, { width: props.largura }]}>
            {/* Capa Album */}

            <ThemedView style={[styles.albumCapaCont, { width: props.largura }]}>
                {props.musica.capaAlbum ? (
                    <Image
                        source={{ uri: props.musica.capaAlbum }}
                        style={{ width: props.largura, height: props.largura }}
                        resizeMode="contain"
                    />
                ) : (
                    <Image
                        source={require("@/assets/images/album_sem_capa.png")}
                        style={{ width: props.largura, height: props.largura }}
                        resizeMode="contain"
                    />
                )}
            </ThemedView>

            {/* Musica Info */}

            <View style={styles.musicaInfo}>
                <ThemedText style={[Tipografias.texto18App, styles.itemAlbumArtista]}>{props.musica.titulo}</ThemedText>
                <ThemedText style={[Tipografias.texto14App, styles.itemAlbumNome]}>
                    {props.musica.album} - {props.musica.artista}
                </ThemedText>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    itemMusicaReproduzindo: {
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },

    albumCapaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        aspectRatio: 1,
        backgroundColor: "#f0f",
        elevation: 4
    },

    musicaInfo: {
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        //backgroundColor: "#ff00ff77",
    },

    itemAlbumArtista: {
        position: "relative",
        display: "flex",
        justifyContent: "center",
        color: "texto.primario",
    },

    itemAlbumNome: {
        position: "relative",
        color: "texto.secundario",
    },
});
