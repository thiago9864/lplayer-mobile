import { Tipografias } from "@/constantes/tipografias";
import { EstadosItemMusica, MusicaTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, NativeSyntheticEvent, StyleSheet } from "react-native";
import ContextMenu, { ContextMenuAction, ContextMenuOnPressNativeEvent } from "react-native-context-menu-view";
import ThemedPressable from "../basicos/ThemedPressable";
import ThemedText from "../basicos/ThemedText";
import ThemedView from "../basicos/ThemedView";

interface ItemMusicaProps {
    musica: MusicaTipo;
    estadoItem: EstadosItemMusica;
    reordenar: boolean;
    arrastando: boolean;
    contextAcoes: ContextMenuAction[];
    onPressPlayStop: (musica: MusicaTipo) => void;
    onPressContextMenu: (musica: MusicaTipo, indice: number) => void;
    onDrag: () => void;
}

export default function ItemMusica({
    musica,
    estadoItem,
    reordenar,
    arrastando,
    contextAcoes,
    onPressPlayStop,
    onPressContextMenu,
    onDrag,
}: ItemMusicaProps): React.JSX.Element {
    const { temaAtivo } = useAppContext();
    const [estado, setEstado] = useState<EstadosItemMusica>(estadoItem);

    const onPressPlayStopHandler = (): void => {
        if (estado !== EstadosItemMusica.OFFLINE && onPressPlayStop) {
            onPressPlayStop(musica);
        }
    };

    const onTouchStartDragHandler = (): void => {
        if (reordenar) {
            onDrag();
        }
    };

    const onPressContextMenuHandler = (e: NativeSyntheticEvent<ContextMenuOnPressNativeEvent>) => {
        if (e.nativeEvent.index === 0) {
            if (estado !== EstadosItemMusica.OFFLINE && onPressContextMenu) {
                onPressContextMenu(musica, e.nativeEvent.index);
            }
        }
    };

    let bgColor = "transparent";
    if (arrastando || estado === EstadosItemMusica.SELECTED_PLAY || estado === EstadosItemMusica.SELECTED_PAUSE) {
        bgColor = "lista.item.selecionado";
    }
    return (
        <ThemedView
            style={[
                styles.itemMusica,
                { backgroundColor: bgColor, opacity: estado === EstadosItemMusica.OFFLINE ? 0.5 : 1 },
            ]}>
            {/* Reordenar */}

            {reordenar ? (
                <ThemedPressable style={styles.itemReordenarBtn} onTouchStart={onTouchStartDragHandler}>
                    <MaterialIcons
                        size={24}
                        style={{ color: parseToken(temaAtivo, "texto.primario") }}
                        name={"drag-handle"}
                    />
                </ThemedPressable>
            ) : null}

            <ThemedPressable
                style={styles.itemMusicaBotao}
                onPress={onPressPlayStopHandler}
                disabled={estado === EstadosItemMusica.OFFLINE}>
                {/* Capa Album / Play */}

                <ThemedView style={styles.capaCont}>
                    {musica.capaAlbum ? (
                        <Image source={{ uri: musica.capaAlbum }} style={styles.imgCapa} resizeMode="contain" />
                    ) : (
                        <Image
                            source={require("@/assets/images/album_sem_capa.png")}
                            style={styles.imgCapa}
                            resizeMode="contain"
                        />
                    )}
                    <ThemedView style={styles.iconeCapa}>
                        {[EstadosItemMusica.SELECTED_PLAY].includes(estado) ? (
                            <MaterialIcons
                                size={24}
                                style={{ color: parseToken(temaAtivo, "texto.primario") }}
                                name={"play-circle-outline"}
                            />
                        ) : null}

                        {[EstadosItemMusica.SELECTED_PAUSE].includes(estado) ? (
                            <MaterialIcons
                                size={24}
                                style={{ color: parseToken(temaAtivo, "texto.primario") }}
                                name={"pause-circle-outline"}
                            />
                        ) : null}
                    </ThemedView>
                </ThemedView>

                {/* Musica */}

                <ThemedText style={[Tipografias.listaItem, styles.itemMusicaTitulo]}>{musica.titulo}</ThemedText>
            </ThemedPressable>

            {/* Context Menu */}

            <ContextMenu
                actions={contextAcoes}
                onPress={onPressContextMenuHandler}
                dropdownMenuMode
                disabled={estado === EstadosItemMusica.OFFLINE}>
                <ThemedView style={styles.itemMusicaContextMenu}>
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
    itemMusica: {
        flexDirection: "row",
        height: 50,
    },
    capaCont: {
        position: "relative",
        width: 48,
        height: 48,
        borderRadius: 8,
        overflow: "hidden",
    },
    imgCapa: {
        width: 48,
        height: 48,
    },
    iconeCapa: {
        position: "absolute",
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    itemReordenarBtn: {
        display: "flex",
        flexDirection: "row",
        width: 50,
        height: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    itemMusicaBotao: {
        flex: 1,
        flexDirection: "row",
        height: 50,
        borderRadius: 3,
        backgroundColor: "transparent",
        textAlign: "left",
        alignItems: "center",
        paddingLeft: 16,
        paddingRight: 16,
    },
    itemMusicaFaixa: {
        paddingLeft: 11,
        width: 30,
        color: "texto.primario",
    },
    itemMusicaTitulo: {
        paddingLeft: 12,
        color: "texto.primario",
    },
    itemMusicaContextMenu: {
        width: 50,
        height: 50,
        maxWidth: 50,
        color: "texto.primario",
        alignItems: "center",
        justifyContent: "center",
        margin: 0,
        padding: 0,
    },
});
