import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedView from "@/componentes/basicos/ThemedView";
import ItemSelecionaPlaylist from "@/componentes/itens_lista/ItemSelecionaPlaylist";
import { Tipografias } from "@/constantes/tipografias";
import { MusicaTipo, PlaylistTipo } from "@/constantes/tipos";
import { useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import {
    Image,
    LayoutChangeEvent,
    NativeScrollEvent,
    NativeSyntheticEvent,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";

const MusicaAdd = {
    id: 3,
    arquivo: "musica.mp3",
    caminho: "caminho",
    fonteId: 1,
    duracao: 123,
    titulo: "Nome da Música 1",
    artista: "Artista 1",
    album: `Album ${3}`,
    capaAlbum: Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri,
    ano: 2025,
    compositor: "Teste 1",
    disco: "1",
    faixa: "1",
    totalReproducoes: 23,
};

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

export default function ModalAddPlaylistScreen() {
    const route = useRoute();

    const [larguraJanela, setLarguraJanela] = useState<number>(0);
    const [paginaScroll, setPaginaScroll] = useState<number>(0);
    const [musicaAdd, setMusicaAdd] = useState<MusicaTipo>();
    const [playlists, setPlaylists] = useState<PlaylistTipo[]>([]);
    const [playlistsSelecionadas, setPlaylistsSelecionadas] = useState<number[]>([]);

    useEffect(() => {
        if ((route?.params as any)?.musicaId) {
            setMusicaAdd(MusicaAdd);
        }
    }, [route]);

    useEffect(() => {
        setPlaylists(mkPlaylists);
        setPlaylistsSelecionadas([2, 5]);
    }, []);

    const onChangeSelecaoHandler = (playlist: PlaylistTipo, selecionada: boolean) => {};

    const onLayoutHandler = (event: LayoutChangeEvent) => {
        setLarguraJanela(event.nativeEvent.layout.width);
    };

    const onMomentumScrollEndHandler = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const horizontalOffset = event.nativeEvent.contentOffset.x;
        setPaginaScroll(() => {
            return Math.floor(horizontalOffset / larguraJanela);
        });
    };

    const numPaginas = Math.ceil(playlists.length / 6);

    return (
        <ThemedView style={styles.pageContainer} onLayout={onLayoutHandler}>
            <View style={styles.dragIndContainer}>
                <ThemedView style={styles.dragInd} />
            </View>
            <ThemedText style={[Tipografias.listaHeaderApp, styles.tituloModal]}>
                Adicionar música a playlist
            </ThemedText>
            {/* <Button onPress={() => navigation.goBack()} title="Dismiss" /> */}
            {musicaAdd ? (
                <View style={styles.modalCont}>
                    <View style={styles.musicaCont}>
                        {/* Album */}

                        <ThemedView style={styles.albumCapaCont}>
                            {musicaAdd.capaAlbum ? (
                                <Image source={{ uri: musicaAdd.capaAlbum }} style={styles.albumCapa} />
                            ) : (
                                <ThemedView style={styles.itemAlbumBg}></ThemedView>
                            )}
                        </ThemedView>

                        {/* Album Info */}

                        <View style={styles.itemAlbumCont}>
                            <ThemedText style={[Tipografias.texto18App, styles.itemAlbumArtista]}>
                                {musicaAdd.artista}
                            </ThemedText>
                            <ThemedText style={[Tipografias.texto14App, styles.itemAlbumNome]}>
                                {musicaAdd.album}
                            </ThemedText>
                        </View>
                    </View>
                    <View style={styles.separadorCont}>
                        <ThemedView style={styles.separador} />
                    </View>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={onMomentumScrollEndHandler}>
                        <View style={[styles.paginaCont, { width: larguraJanela * numPaginas }]}>
                            {playlists.map((item, index) => {
                                return (
                                    <ItemSelecionaPlaylist
                                        key={`item-seleciona-playlist-${index}`}
                                        playlist={item}
                                        largura={larguraJanela}
                                        selecionada={playlistsSelecionadas.includes(item.id)}
                                        onChangeSelecao={onChangeSelecaoHandler}
                                    />
                                );
                            })}
                        </View>
                    </ScrollView>
                    <View style={styles.indicadorPaginacao}>
                        <View style={styles.indicadorCentro}>
                            {new Array(numPaginas).fill(null).map((_, i) => {
                                let cor = "texto.terciario";
                                if (i === paginaScroll) {
                                    cor = "texto.primario";
                                }
                                return (
                                    <ThemedView
                                        key={`scroll-pagina-${i}`}
                                        style={[styles.indicadorPag, { backgroundColor: cor }]}
                                    />
                                );
                            })}
                        </View>
                    </View>
                </View>
            ) : (
                <View>{/* Carregamento*/}</View>
            )}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        height: 400,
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
    indicadorPag: {
        width: 8,
        height: 8,
        borderRadius: 4,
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
    },
    musicaCont: {
        position: "relative",
        display: "flex",
        flexDirection: "row",
        paddingVertical: 16,
        paddingHorizontal: 16,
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
    separadorCont: {
        paddingHorizontal: 16,
    },
    separador: {
        height: 1,
        width: "100%",
        backgroundColor: "lista.separador",
    },
    paginaCont: {
        display: "flex",
        // flexDirection: "row",
        height: 40 * 6,
        flexWrap: "wrap",
    },
    indicadorPaginacao: {
        height: 40,
        alignItems: "center",
        justifyContent: "center",
    },
});
