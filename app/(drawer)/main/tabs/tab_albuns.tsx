import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedView from "@/componentes/basicos/ThemedView";
import ItemHeaderAlbum from "@/componentes/itens_lista/ItemHeaderAlbum";
import ItemMusicaAlbum from "@/componentes/itens_lista/ItemMusicaAlbum";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { Tipografias } from "@/constantes/tipografias";
import { AlbumTipo, MusicaTipo, SectionAlbum, SectionDataAlbum } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Image, SectionList, SectionListData, StyleSheet } from "react-native";

const mkSections: SectionAlbum[] = new Array(2).fill(null).map((_, i) => {
    const album: AlbumTipo = {
        id: i,
        nome: `Album ${i}`,
        capa: i % 4 !== 0 ? Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri : undefined,
        nomeArtista: `Artista ${i}`,
        numMusicas: 3 * (i + 1),
    };
    const musicas: MusicaTipo[] = new Array(8 - (i % 5) + 1).fill(null).map((_, j) => {
        return {
            id: j,
            arquivo: "musica.mp3",
            caminho: "caminho",
            fonteId: 1,
            duracao: 123,
            titulo: `Nome da Música ${j}`,
            artista: `Artista ${i}`,
            album: `Album ${j}`,
            capaAlbum: i % 4 === 0 ? Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri : undefined,
            ano: 2025,
            compositor: "Teste 1",
            disco: "1",
            faixa: "1",
            totalReproducoes: 23,
        };
    });
    const ret: SectionAlbum = {
        album,
        data: musicas.map((x) => {
            return {
                album,
                musica: x,
            };
        }),
    };
    return ret;
});

export default function TabAlbuns() {
    const nav = useNavigation();
    const { temaAtivo, artistaSelecionado, setArtistaSelecionado, setMusicaReproduzindo } = useAppContext();
    const [albumSections, setAlbumSections] = useState<SectionListData<any, SectionAlbum>[]>([]);

    useEffect(() => {
        setAlbumSections(mkSections);
    }, []);

    const onPressMusicaAlbumHandler = (album: AlbumTipo, musica: MusicaTipo): void => {
        console.log("onClickMusicaAlbum:", "album", album, "musica", musica);
        setMusicaReproduzindo(musica);
    };

    const onPressAddMusicaPlaylistHandler = (musica: MusicaTipo): void => {
        console.log("Abre modal com musica", musica);
        nav.navigate("modalAddPlaylist", { musicaId: musica.id });
    };

    const onPressFecharSelecaoArtistaHandler = (): void => {
        setArtistaSelecionado(undefined);
    };

    const renderItem = useCallback(({ item, index }: { item: SectionDataAlbum; index: number }) => {
        return (
            <ItemMusicaAlbum
                indice={index}
                key={`item-musica-album-${index}`}
                item={item}
                estadoItem={index % 4}
                onPressPlayStop={onPressMusicaAlbumHandler}
                onPressAddPlaylist={onPressAddMusicaPlaylistHandler}
            />
        );
    }, []);

    const renderSectionHeader = useCallback(({ section }: { section: SectionAlbum }) => {
        return (
            <ItemHeaderAlbum
                //key={`item-header-album-${index}`}
                section={section}
            />
        );
    }, []);

    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
                        
            {artistaSelecionado ? (
                <ThemedView style={styles.viewArtistaSel}>
                    <ThemedText
                        style={[
                            Tipografias.texto13,
                            styles.label,
                        ]}>{`Mostrando albuns de ${artistaSelecionado.nome}`}</ThemedText>
                    <ThemedPressable style={styles.btnFechar} onPress={onPressFecharSelecaoArtistaHandler}>
                        <MaterialIcons
                            size={16}
                            style={{ color: parseToken(temaAtivo, "texto.primario") }}
                            name={"close"}
                        />
                    </ThemedPressable>
                </ThemedView>
            ) : null}

            <SectionList
                sections={albumSections}
                //keyExtractor={(item.album.id, index) => item.album.id + index}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
    viewArtistaSel: {
        flex: 1,
        flexDirection: "row",
        height: 48,
        minHeight: 48,
        width: "100%",
        backgroundColor: "primaria",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: 16,
    },
    label: {
        color: "texto.primario",
    },
    btnFechar: {
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
});
