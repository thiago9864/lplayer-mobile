import CustomFormSheet from "@/componentes/basicos/CustomFormSheet";
import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedView from "@/componentes/basicos/ThemedView";
import FormSheetEditarPlaylist from "@/componentes/formSheets/editarPlaylist";
import ItemMusica from "@/componentes/itens_lista/ItemMusica";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { Tipografias } from "@/constantes/tipografias";
import { MusicaTipo, PlaylistTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Image, LayoutChangeEvent, NativeSyntheticEvent, StyleSheet, View } from "react-native";
import ContextMenu, { ContextMenuOnPressNativeEvent } from "react-native-context-menu-view";
import DraggableFlatList, { DragEndParams, RenderItemParams } from "react-native-draggable-flatlist";

const mkPlaylist = {
    id: 2,
    //nome: `Playlist 2`,
    nome: `Playlist com nome grande para testar`,
    capa: Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri,
    numMusicas: 8,
    totalDuracao: 2250,
    nomeDispositivo: "Local",
};

const mkMusicasPlaylist: MusicaTipo[] = new Array(18).fill(null).map((_, j) => {
    return {
        id: j,
        ordem: j,
        arquivo: "musica.mp3",
        caminho: "caminho",
        fonteId: 1,
        duracao: 123,
        titulo: `Nome da Música ${j}`,
        artista: `Artista ${j}`,
        album: `Album ${j}`,
        capaAlbum: j !== 2 ? Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri : undefined,
        ano: 2025,
        compositor: "Teste 1",
        disco: "1",
        faixa: "1",
        totalReproducoes: 23,
    };
});

const segundosOuvidos = 1256;

const contextPlaylistAcoes = [{ title: "Editar capa" }, { title: "Editar nome" }];
const contextMusicaAcoes = [{ title: "Remover da playlist" }];

export default function DetalhePlaylistScreen() {
    const { temaAtivo } = useAppContext();
    const nav = useNavigation();

    const { playlist_id } = useLocalSearchParams();

    const [larguraJanela, setLarguraJanela] = useState<number>(0);
    const [alturaJanela, setAlturaJanela] = useState<number>(0);
    const [reordenacao, setReordenacao] = useState<boolean>(false);
    const [isDragging, setIsDragging] = useState<boolean>(false);
    const [nomePlaylist, setNomePlaylist] = useState<string>();
    const [playlist, setPlaylist] = useState<PlaylistTipo>();
    const [musicas, setMusicas] = useState<MusicaTipo[]>([]);

    const formSheetRef = useRef<CustomFormSheet>(null);

    useEffect(() => {
        setNomePlaylist(mkPlaylist.nome);
        setPlaylist(mkPlaylist);
        setMusicas(mkMusicasPlaylist);
    }, [playlist_id]);

    const onPressReordenar = () => {
        setReordenacao((prev) => {
            return !prev;
        });
    };

    const onPressMusicaPlayStopHandler = (musica: MusicaTipo) => {
        console.log("onPressMusicaPlayStopHandler: musica", musica);
    };

    const onPressMusicaContextMenuHandler = (musica: MusicaTipo, indice: number) => {
        console.log("onPressMusicaContextMenuHandler: musica", musica, "indice", indice);
    };

    const onLayoutHandler = (event: LayoutChangeEvent) => {
        setLarguraJanela(event.nativeEvent.layout.width);
        setAlturaJanela(event.nativeEvent.layout.height);
    };

    const onPressContextMenu = (e: NativeSyntheticEvent<ContextMenuOnPressNativeEvent>) => {
        //console.warn(`Pressed ${e.nativeEvent.name} at index ${e.nativeEvent.index}`);
        if (e.nativeEvent.index === 0) {
            // editar capa
        } else if (e.nativeEvent.index === 1) {
            // editar titulo
            //nav.navigate("modalEditarPlaylist", { playlistId: mkPlaylist.id });
            formSheetRef.current?.mostrar();
        }
    };

    useLayoutEffect(() => {
        nav.setOptions({
            headerRight: () => {
                return (
                    <View style={styles.header}>
                        <ThemedPressable style={styles.botao} onPress={onPressReordenar}>
                            <MaterialIcons
                                size={24}
                                style={{ zIndex: 1, color: parseToken(temaAtivo, "nav.header.titulo") }}
                                name={"reorder"}
                            />
                            {reordenacao ? <ThemedView style={styles.headerBtnAtivo} /> : null}
                        </ThemedPressable>
                        <ContextMenu actions={contextPlaylistAcoes} onPress={onPressContextMenu} dropdownMenuMode>
                            <ThemedView style={styles.iconeContextMenu}>
                                <MaterialIcons
                                    size={24}
                                    style={{ color: parseToken(temaAtivo, "nav.header.titulo") }}
                                    name={"more-vert"}
                                />
                            </ThemedView>
                        </ContextMenu>
                    </View>
                );
            },
        });
    });

    const onDragBeginHandler = () => {
        setIsDragging(true);
    };

    const onDragEndHandler = ({ data, from, to }: DragEndParams<MusicaTipo>) => {
        setMusicas(data);
        setIsDragging(false);
        console.log("onDragEndHandler", from, to);
    };

    const renderItem = ({ item, drag, isActive }: RenderItemParams<MusicaTipo>) => {
        return (
            <ItemMusica
                key={`item-musica-${item.ordem}`}
                musica={item}
                contextAcoes={contextMusicaAcoes}
                reordenar={reordenacao}
                arrastando={isActive}
                estadoItem={0}
                onPressPlayStop={onPressMusicaPlayStopHandler}
                onPressContextMenu={onPressMusicaContextMenuHandler}
                onDrag={drag}
            />
        );
    };

    let labelDuracao = "";
    let labelOuvidos = "";

    if (mkPlaylist.totalDuracao > 3600) {
        const horasTotais = Math.floor(mkPlaylist.totalDuracao / 3600);
        const minutosLocais = Math.round(mkPlaylist.totalDuracao) % 3600;
        labelDuracao = horasTotais > 10 ? "" : "0";
        labelDuracao += `${horasTotais}h`;
        labelDuracao += minutosLocais > 10 ? "" : "0";
        labelDuracao += `${minutosLocais}min`;
    } else {
        const minutosTotais = Math.floor(mkPlaylist.totalDuracao / 60);
        const segundosTotais = Math.round(mkPlaylist.totalDuracao) % 60;
        labelDuracao = minutosTotais > 10 ? "" : "0";
        labelDuracao += `${minutosTotais}min `;
        labelDuracao += segundosTotais > 10 ? "" : "0";
        labelDuracao += `${segundosTotais}seg`;
    }

    const minutosOuvidos = Math.floor(segundosOuvidos / 60);
    labelOuvidos = minutosOuvidos > 10 ? "" : "0";
    labelOuvidos += `${minutosOuvidos}min `;

    return (
        <ThemedView style={styles.pageContainer} onLayout={onLayoutHandler}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <View style={styles.headerPlaylist}>
                <ThemedView style={[styles.capaCont]}>
                    {mkPlaylist.capa ? (
                        <Image source={{ uri: mkPlaylist.capa }} style={styles.imgCapa} resizeMode="contain" />
                    ) : (
                        <Image
                            source={require("@/assets/images/album_sem_capa.png")}
                            style={styles.imgCapa}
                            resizeMode="contain"
                        />
                    )}
                </ThemedView>
                <View
                    style={[
                        styles.headerTextos,
                        {
                            width:
                                larguraJanela -
                                styles.capaCont.height -
                                styles.headerPlaylist.padding * 2 -
                                styles.headerPlaylist.gap,
                        },
                    ]}>
                    <ThemedText style={[{ ...Tipografias.titulo }, styles.titulo]}>{mkPlaylist.nome}</ThemedText>
                    <ThemedText style={{ ...Tipografias.subtitulo, color: "texto.primario" }}>
                        {mkPlaylist.numMusicas === 1 ? "1 música" : `${mkPlaylist.numMusicas} músicas, ${labelDuracao}`}
                    </ThemedText>
                    <View style={styles.espacador} />
                    <ThemedText style={{ ...Tipografias.texto13, color: "texto.secundario" }}>
                        {labelOuvidos}
                    </ThemedText>
                </View>
            </View>

            <DraggableFlatList
                data={musicas}
                keyExtractor={(item) => `item-musica=${item.ordem}`}
                renderItem={renderItem}
                onDragBegin={onDragBeginHandler}
                onDragEnd={onDragEndHandler}
                //autoscrollThreshold={100}
                //autoscrollSpeed={5}
                containerStyle={{ height: alturaJanela - styles.capaCont.height - styles.headerPlaylist.padding * 2 }}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
            />

            <CustomFormSheet
                ref={formSheetRef}
                alturaComponente={184}
                componente={
                    <FormSheetEditarPlaylist
                        key={"form-sheet-editar-playlist"}
                        playlistId={1}
                        fecharFn={() => formSheetRef.current?.esconder()}
                    />
                }
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
    espacador: {
        flex: 1,
    },
    // Header da navegação
    header: {
        flexDirection: "row",
        paddingRight: 4,
    },
    botao: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    headerBtnAtivo: {
        position: "absolute",
        width: 32,
        height: 32,
        borderRadius: 16,
        zIndex: 0,
        backgroundColor: "nav.item.ativo",
    },
    iconeContextMenu: {
        width: 48,
        height: 50,
        maxWidth: 50,
        color: "texto.primario",
        alignItems: "center",
        justifyContent: "center",
        margin: 0,
        padding: 0,
    },
    // Header da playlist
    headerPlaylist: {
        flexDirection: "row",
        width: "100%",
        padding: 16,
        textAlign: "left",
        gap: 16,
    },
    capaCont: {
        position: "relative",
        width: 120,
        height: 120,
        borderRadius: 8,
        overflow: "hidden",
    },
    itemPlaylistCapa: {
        width: 120,
        height: 120,
        zIndex: 1,
    },
    imgCapa: {
        width: 120,
        height: 120,
    },
    headerTextos: {
        paddingBottom: 8,
    },
    titulo: {
        color: "texto.primario",
        width: "100%",
    },
    tituloBtn: {
        color: "inputtext.cor",
        width: "100%",
    },
    inputButton: {
        backgroundColor: "inputtext.fundo",
        borderColor: "inputtext.borda",
        borderWidth: 1,
        borderRadius: 8,
        marginLeft: -5,
        paddingLeft: 5,
    },
    separador: {
        height: 8,
    },
});
