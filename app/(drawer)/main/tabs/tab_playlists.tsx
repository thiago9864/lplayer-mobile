import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedView from "@/componentes/basicos/ThemedView";
import ItemPlaylist from "@/componentes/itens_lista/ItemPlaylist";
import { ListaSemDados } from "@/componentes/itens_lista/ListaSemDados";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { PlaylistTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useCallback, useState } from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";

const mkPlaylists = new Array(15).fill(null).map((_, i) => {
    return {
        id: i,
        nome: `Playlist ${i}`,
        capa: i % 3 !== 0 ? Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri : undefined,
        numMusicas: 3 * (i + 1),
        totalDuracao: 12 * (i + 1),
        nomeDispositivo: "Local",
    };
});

export default function TabPlaylists() {
    const { temaAtivo } = useAppContext();
    const [playlists, setPlaylists] = useState<PlaylistTipo[]>([]);

    const onPressDetalhePlaylist = () => {
        router.navigate("/main/detalhe_playlist/5");
    };
    const onPressApagarPlaylist = () => {
        console.log("apagar playlist");
    };
    const onPressAddPlaylist = () => {
        setPlaylists(mkPlaylists);
    };

    const renderItem = useCallback(({ item, index }: { item: PlaylistTipo; index: number }) => {
        return (
            <ItemPlaylist
                key={`item-playlist-${index}`}
                playlist={item}
                selecionada={index === 2}
                onPressPlaylist={onPressDetalhePlaylist}
                onPressApagarPlaylist={onPressApagarPlaylist}
            />
        );
    }, []);

    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <FlatList
                data={playlists}
                renderItem={renderItem}
                keyExtractor={(item) => `playlists-${item.id}`}
                ItemSeparatorComponent={() => <ThemedView style={styles.separador} />}
                scrollEventThrottle={100}
                removeClippedSubviews
                ListEmptyComponent={() => <ListaSemDados mensagem="Crie uma playlist" />}
                ListFooterComponent={() => <View style={styles.espacadorFab} />}
            />
            <ThemedPressable style={styles.fabAdd} onPress={onPressAddPlaylist}>
                <MaterialIcons size={24} style={{ color: parseToken(temaAtivo, "botao.titulo") }} name={"add"} />
            </ThemedPressable>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
    separador: {
        width: "100%",
        height: 5,
        backgroundColor: "transparent",
    },
    fabAdd: {
        position: "absolute",
        width: 56,
        height: 56,
        right: 16,
        bottom: 16,
        borderRadius: 16,
        backgroundColor: "botao.default.fundo",
        alignItems: "center",
        justifyContent: "center",
    },
    espacadorFab: {
        height: 76,
    },
});
