import { Tipografias } from "@/constantes/tipografias";
import { EstadosReproducao } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseTokenParaString } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
//import * as NavigationBar from "expo-navigation-bar";
import { useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Platform, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ThemedPressable from "./basicos/ThemedPressable";
import ThemedText from "./basicos/ThemedText";
import ThemedView from "./basicos/ThemedView";

export default function MusicaReproduzindo() {
    const nav = useNavigation();
    const { temaAtivo, musicaReproduzindo, abreModalReproduzindo, setAbreModalReproduzindo } = useAppContext();
    const insets = useSafeAreaInsets();

    const [statusReproducao, setStatusReproducao] = useState<EstadosReproducao>(EstadosReproducao.REPRODUZINDO);

    useEffect(() => {
        if (Platform.OS === "android") {
            // Set the navigation bar style
            const cor = parseTokenParaString(temaAtivo, "nav.background");
            // if (cor) {
            //     NavigationBar.setBackgroundColorAsync(cor);
            // }
        }
    }, [temaAtivo]);

    const btnPlayStopHandler = () => {
        setStatusReproducao((prev) => {
            if (prev === EstadosReproducao.REPRODUZINDO) {
                return EstadosReproducao.PAUSADO;
            } else {
                return EstadosReproducao.REPRODUZINDO;
            }
        });
    };

    const onPressModalReproduzindoHandler = () => {
        nav.navigate("modalReproduzindo");
    };

    if (!musicaReproduzindo) {
        return null;
    }

    return (
        <ThemedView style={[styles.playerCont, { paddingBottom: insets.bottom }]}>
            {/* Andamento da musica */}

            <ThemedView style={styles.progressoCont}>
                <ThemedView style={styles.progressoInd} />
            </ThemedView>

            <ThemedView style={styles.musicaCont}>
                <ThemedPressable style={styles.btnModalReproduzindo} onPress={onPressModalReproduzindoHandler}>
                    {/* Album */}

                    <ThemedView style={styles.albumCapaCont}>
                        {musicaReproduzindo.capaAlbum ? (
                            <Image source={{ uri: musicaReproduzindo.capaAlbum }} style={styles.albumCapa} />
                        ) : (
                            <ThemedView style={styles.itemAlbumBg}></ThemedView>
                        )}
                    </ThemedView>

                    {/* Album Info */}

                    <View style={styles.itemAlbumCont}>
                        <ThemedText style={[Tipografias.texto18App, styles.itemAlbumArtista]}>
                            {musicaReproduzindo.titulo}
                        </ThemedText>
                        <ThemedText style={[Tipografias.texto14App, styles.itemAlbumNome]}>
                            {musicaReproduzindo.album} - {musicaReproduzindo.artista}
                        </ThemedText>
                    </View>
                </ThemedPressable>

                <View style={styles.espacador} />

                {/* Play/Pause */}
                <Pressable style={styles.btnPlayStop} onPress={btnPlayStopHandler}>
                    {statusReproducao === EstadosReproducao.REPRODUZINDO ? (
                        <MaterialIcons
                            size={36}
                            style={{ color: parseTokenParaString(temaAtivo, "texto.primario") }}
                            name={"play-circle-outline"}
                        />
                    ) : (
                        <MaterialIcons
                            size={36}
                            style={{ color: parseTokenParaString(temaAtivo, "texto.primario") }}
                            name={"pause-circle-outline"}
                        />
                    )}
                </Pressable>
            </ThemedView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    playerCont: {
        backgroundColor: "barrareproducao.background",
    },
    musicaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "row",
        height: 60,
        alignItems: "center",
        paddingHorizontal: 8,
    },
    albumCapaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: 48,
        height: 48,
    },
    albumCapa: {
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
        marginLeft: 16,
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
    progressoCont: {
        height: 3,
        backgroundColor: "barrareproducao.progresso.fundo",
    },
    progressoInd: {
        width: "50%",
        height: 3,
        backgroundColor: "barrareproducao.progresso.indicador",
    },
    espacador: {
        flex: 1,
    },
    btnPlayStop: {
        marginRight: 8,
    },
    btnModalReproduzindo: {
        flexDirection: "row",
        alignItems: "center",
    },
});
