import ThemedView from "@/componentes/basicos/ThemedView";
import { Tipografias } from "@/constantes/tipografias";
import { PlaylistTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, StyleSheet } from "react-native";
import ThemedPressable from "../basicos/ThemedPressable";
import ThemedText from "../basicos/ThemedText";

interface ItemPlaylistProps {
    playlist: PlaylistTipo;
    selecionada: boolean;
    onPressPlaylist?: (playlist: PlaylistTipo) => void;
    onPressApagarPlaylist?: (playlist: PlaylistTipo) => void;
}

enum EstadosItemPlaylist {
    DEFAULT,
    HOVER,
    SELECTED,
}

export default function ItemPlaylist({
    playlist,
    selecionada,
    onPressPlaylist,
    onPressApagarPlaylist,
}: ItemPlaylistProps): React.JSX.Element {
    const { temaAtivo } = useAppContext();
    const [estado, setEstado] = useState<EstadosItemPlaylist>(
        selecionada ? EstadosItemPlaylist.SELECTED : EstadosItemPlaylist.DEFAULT
    );

    const onPressHandler = (): void => {
        if (estado !== EstadosItemPlaylist.SELECTED && onPressPlaylist) {
            onPressPlaylist(playlist);
        }
    };

    const onPressApagarHandler = (): void => {
        if (onPressApagarPlaylist) {
            onPressApagarPlaylist(playlist);
        }
    };

    let bgColor = "lista.item.background.primario";
    if (estado === EstadosItemPlaylist.SELECTED) {
        bgColor = "lista.item.selecionado";
    }

    const minutos = Math.floor(playlist.totalDuracao / 60);
    const segundos = Math.round(playlist.totalDuracao) % 60;

    return (
        <ThemedView style={[styles.itemPlaylist, { backgroundColor: bgColor }]}>
            <ThemedPressable onPress={onPressHandler} style={styles.pressablePlaylist}>
                {/* Imagem da Playlist */}

                <ThemedView style={styles.itemPlaylistCapaCont}>
                    {playlist.capa ? (
                        <Image source={{ uri: playlist.capa }} style={styles.itemPlaylistCapa} />
                    ) : (
                        <Image
                            source={require("@/assets/images/album_sem_capa.png")}
                            style={styles.itemPlaylistBg}
                            resizeMode="contain"
                        />
                    )}
                </ThemedView>

                {/* Info da playlist */}

                <ThemedView style={styles.itemPlaylistNome}>
                    <ThemedText style={[Tipografias.listaItemBold, styles.itemPlaylistTitulo]}>
                        {playlist.nome}
                    </ThemedText>
                    <ThemedText style={[Tipografias.listaItem, styles.itemPlaylistNumMusicas]}>
                        {playlist.numMusicas === 1 ? "1 música" : `${playlist.numMusicas} músicas`},{" "}
                        {minutos < 10 ? `0${minutos}` : minutos}:{segundos < 10 ? `0${segundos}` : segundos}
                    </ThemedText>
                    <ThemedText style={[Tipografias.listaItemBold, styles.itemPlaylistDispositivo]}>
                        {playlist.nomeDispositivo}
                    </ThemedText>
                </ThemedView>
            </ThemedPressable>

            {/* Apagar */}

            <ThemedPressable style={styles.btnApagarPlaylist} onPress={onPressApagarHandler}>
                <MaterialIcons size={24} style={{ color: parseToken(temaAtivo, "texto.primario") }} name={"delete"} />
            </ThemedPressable>
        </ThemedView>
    );
}

/*
export default function ItemPlaylist() {
    const { temaAtivo } = useAppContext();
    const onPressDetalhePlaylist = () => {
        router.navigate("/main/detalhe_playlist/5");
    };
    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={temaAtivo["headerBackground"]} />
            <ThemedText style={{ ...Tipografias.texto18App, color: "textoPrimary" }}>TabPlaylists</ThemedText>
            <Button onPress={onPressDetalhePlaylist} title="Detalhes playlist" />
        </ThemedView>
    );
}
*/

const styles = StyleSheet.create({
    itemPlaylist: {
        flex: 1,
        //display: "grid",
        //gridTemplate-columns: 83px auto 50px,
        flexDirection: "row",
        width: "100%",
        height: 76,
        backgroundColor: "transparent",
        textAlign: "left",
        alignItems: "center",
        paddingLeft: 8,
    },
    pressablePlaylist: {
        flex: 1,
        flexDirection: "row",
        paddingLeft: 8,
    },
    itemPlaylistCapaCont: {
        position: "relative",
        width: 60,
        height: 60,
    },
    itemPlaylistCapa: {
        objectFit: "contain",
        width: 60,
        height: 60,
        zIndex: 1,
        borderRadius: 4,
    },
    itemPlaylistNome: {
        display: "flex",
        flexDirection: "column",
        //width: "100%",
        //height: 95,
        paddingLeft: 12,
        paddingTop: 8,
        //backgroundColor: "#f0f",
    },
    itemPlaylistTitulo: {
        color: "texto.primario",
        lineHeight: 15,
        //width: "calc(100% - 8)",
        //whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
    },
    itemPlaylistSemCapaNome: {
        position: "relative",
        color: "texto.primario",
    },
    itemPlaylistDispositivo: {
        color: "texto.terciario",
    },
    itemPlaylistBg: {
        display: "flex",
        flexDirection: "column",
        width: 60,
        height: 60,
        borderRadius: 4,
        backgroundColor: "lista.album.fundo",
        zIndex: 0,
        alignItems: "center",
        justifyContent: "center",
    },
    btnApagarPlaylist: {
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    itemPlaylistDuracao: {
        color: "texto.primario",
    },
    itemPlaylistNumMusicas: {
        color: "texto.secundario",
    },
});
