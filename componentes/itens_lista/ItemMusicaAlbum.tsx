import { Tipografias } from "@/constantes/tipografias";
import { AlbumTipo, EstadosItemMusica, MusicaTipo, SectionDataAlbum } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { NativeSyntheticEvent, Pressable, StyleSheet } from "react-native";
import ContextMenu, { ContextMenuOnPressNativeEvent } from "react-native-context-menu-view";
import ThemedText from "../basicos/ThemedText";
import ThemedView from "../basicos/ThemedView";

interface ItemMusicaProps {
    indice: number;
    item: SectionDataAlbum;
    estadoItem: EstadosItemMusica;
    onPressPlayStop: (album: AlbumTipo, musica: MusicaTipo) => void;
    onPressAddPlaylist: (musica: MusicaTipo) => void;
}

export default function ItemMusicaAlbum({
    indice,
    item,
    estadoItem,
    onPressPlayStop,
    onPressAddPlaylist,
}: ItemMusicaProps): React.JSX.Element {
    const { temaAtivo } = useAppContext();
    const [estado, setEstado] = useState<EstadosItemMusica>(estadoItem);

    const onPressPlayStopHandler = (): void => {
        if (estado !== EstadosItemMusica.OFFLINE && onPressPlayStop) {
            onPressPlayStop(item.album, item.musica);
        }
    };

    const onPressContextMenu = (e: NativeSyntheticEvent<ContextMenuOnPressNativeEvent>) => {
        console.warn(`Pressed ${e.nativeEvent.name} at index ${e.nativeEvent.index}`);
        if (e.nativeEvent.index === 0) {
            if (estado !== EstadosItemMusica.OFFLINE && onPressAddPlaylist) {
                onPressAddPlaylist(item.musica);
            }
        }
    };

    let bgColor = "transparent";
    if (estado === EstadosItemMusica.SELECTED_PLAY || estado === EstadosItemMusica.SELECTED_STOP) {
        bgColor = "lista.item.selecionado";
    }
    return (
        <ThemedView
            style={[
                styles.itemMusicaAlbum,
                { backgroundColor: bgColor, opacity: estado === EstadosItemMusica.OFFLINE ? 0.5 : 1 },
            ]}>
            <Pressable
                style={styles.itemMusicaAlbumBotao}
                onPress={onPressPlayStopHandler}
                disabled={estado === EstadosItemMusica.OFFLINE}>
                {/* Faixa */}

                <ThemedView style={styles.itemMusicaAlbumContFaixa}>
                    {[EstadosItemMusica.SELECTED_PLAY].includes(estado) ? (
                        <MaterialIcons
                            size={24}
                            style={{ color: parseToken(temaAtivo, "texto.primario") }}
                            name={"play-arrow"}
                        />
                    ) : (
                        <ThemedText style={[Tipografias.listaItem, styles.itemMusicaAlbumFaixa]}>
                            {indice + 1}
                        </ThemedText>
                    )}
                </ThemedView>

                {/* Musica */}

                <ThemedText style={[Tipografias.listaItem, styles.itemMusicaAlbumTitulo]}>
                    {item.musica.titulo}
                </ThemedText>
            </Pressable>

            {/* Context Menu */}

            <ContextMenu
                actions={[{ title: "Adicionar a playlist" }]}
                onPress={onPressContextMenu}
                dropdownMenuMode
                disabled={estado === EstadosItemMusica.OFFLINE}>
                <ThemedView style={styles.itemMusicaAlbumContextMenu}>
                    <MaterialIcons
                        size={24}
                        style={{ color: parseToken(temaAtivo, "texto.primario") }}
                        name={"more-vert"}
                    />
                </ThemedView>
            </ContextMenu>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    itemMusicaAlbum: {
        flex: 1,
        flexDirection: "row",
        height: 50,
        minHeight: 50,
        maxHeight: 50,
    },
    itemMusicaAlbumContFaixa: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        width: 30,
    },
    itemMusicaAlbumBotao: {
        flex: 1,
        flexDirection: "row",
        height: 50,
        borderRadius: 3,
        backgroundColor: "transparent",
        textAlign: "left",
        alignItems: "center",
        paddingLeft: 6,
        paddingRight: 16,
    },
    itemMusicaAlbumFaixa: {
        paddingLeft: 11,
        width: 30,
        color: "texto.primario",
    },
    itemMusicaAlbumTitulo: {
        paddingLeft: 12,
        color: "texto.primario",
    },
    itemMusicaAlbumContextMenu: {
        width: 48,
        height: 50,
        maxWidth: 50,
        color: "texto.primario",
        alignItems: "center",
        justifyContent: "center",
        margin: 0,
        padding: 0,
    },
});
