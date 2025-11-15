import { Tipografias } from "@/constantes/tipografias";
import { SectionAlbum } from "@/constantes/tipos";
import { Image, StyleSheet, View } from "react-native";
import ThemedText from "../basicos/ThemedText";
import ThemedView from "../basicos/ThemedView";

interface ItemHeaderProps {
    section: SectionAlbum;
}

export default function ItemHeaderAlbum(props: ItemHeaderProps): React.JSX.Element {
    return (
        <ThemedView style={styles.itemAlbum}>
            {/* Album */}

            <ThemedView style={styles.itemAlbumCapaCont}>
                {props.section.album.capa ? (
                    <Image source={{ uri: props.section.album.capa }} style={styles.itemAlbumCapa} />
                ) : (
                    <Image
                        source={require("@/assets/images/album_sem_capa.png")}
                        style={styles.itemAlbumBg}
                        resizeMode="contain"
                    />
                )}
            </ThemedView>

            {/* Album Info */}

            <View style={styles.itemAlbumCont}>
                <ThemedText style={[Tipografias.texto18App, styles.itemAlbumArtista]}>
                    {props.section.album.nomeArtista}
                </ThemedText>
                <ThemedText style={[Tipografias.texto14App, styles.itemAlbumNome]}>
                    {props.section.album.nome}
                </ThemedText>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    itemAlbum: {
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "row",
        height: 60,
        paddingHorizontal: 16,
        backgroundColor: "lista.secao.fundo",
        alignItems: "center",
    },

    itemAlbumCapaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
    },

    itemAlbumCapa: {
        objectFit: "contain",
        width: 48,
        height: 48,
        zIndex: 1,
        borderRadius: 4,
    },

    itemAlbumCont: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        //width: 100%,
        marginLeft: 16,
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

    itemAlbumBg: {
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
        borderRadius: 4,
        backgroundColor: "lista.album.fundo",
        zIndex: 0,
        alignItems: "center",
        justifyContent: "center",
    },
});
