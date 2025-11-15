import BarraAndamento from "@/componentes/BarraAndamento";
import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedView from "@/componentes/basicos/ThemedView";
import ItemMusicaReproduzindo from "@/componentes/itens_lista/ItemMusicaReproduzindo";
import { Tipografias } from "@/constantes/tipografias";
import { EstadosReproducao, MusicaTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken, parseTokenParaString } from "@/utils/StyleSheetHelpers";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    FlatList,
    Image,
    LayoutChangeEvent,
    NativeScrollEvent,
    NativeSyntheticEvent,
    StyleSheet,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const mkMusicas: MusicaTipo[] = new Array(9).fill(null).map((_, j) => {
    return {
        id: j,
        arquivo: "musica.mp3",
        caminho: "caminho",
        fonteId: 1,
        duracao: 123,
        titulo: "Nome da Música 1",
        artista: "Artista 1",
        album: `Album ${j}`,
        capaAlbum: j % 4 === 0 ? undefined : Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri,
        ano: 2025,
        compositor: "Teste 1",
        disco: "1",
        faixa: "1",
        totalReproducoes: 23,
    };
});
export default function ModalReproduzindo() {
    const navigation = useNavigation();
    const { temaAtivo, musicaReproduzindo } = useAppContext();
    const insets = useSafeAreaInsets();
    const listRef = useRef<FlatList>(null)

    const [larguraJanela, setLarguraJanela] = useState<number>(0);
    const [indiceMusicaFila, setIndiceMusicaFila] = useState<number>(0);
    const [capaBg, setCapaBg] = useState<string | undefined>();
    const [statusReproducao, setStatusReproducao] = useState<EstadosReproducao>(EstadosReproducao.REPRODUZINDO);
    const [tempo, setTempo] = useState<number>(0);

    useEffect(() => {
        if(listRef?.current){
            listRef.current.scrollToIndex({
                index: indiceMusicaFila,
                animated: true
            })
        }
    }, [indiceMusicaFila, listRef]);

    const onPressBack = () => {
        navigation.goBack();
    };

    const btnPlayStopHandler = () => {
        setStatusReproducao((prev) => {
            if (prev === EstadosReproducao.REPRODUZINDO) {
                return EstadosReproducao.PAUSADO;
            } else {
                return EstadosReproducao.REPRODUZINDO;
            }
        });
    };
    const btnVoltarHandler = () => {
        setIndiceMusicaFila((prev)=>{
            if(prev > 0){
                return prev-1;
            }
            return prev
        })
    };

    const btnAvancarHandler = () => {
        setIndiceMusicaFila((prev)=>{
            if(prev < mkMusicas.length-1){
                return prev+1;
            }
            return prev
        })
    };

    const onLayoutHandler = (event: LayoutChangeEvent) => {
        setLarguraJanela(event.nativeEvent.layout.width);
    };

    const onSeekHandler = (value: number) => {
        setTempo(value);
    };

    const onMomentumScrollEndHandler = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const horizontalOffset = event.nativeEvent.contentOffset.x;
        const ind = Math.floor(horizontalOffset / larguraJanela);
        setCapaBg(mkMusicas[ind].capaAlbum);
        setIndiceMusicaFila(() => {
            return ind;
        });
    };

    const renderItem = useCallback(
        ({ item, index }: { item: MusicaTipo; index: number }) => {
            return <ItemMusicaReproduzindo key={`item-musica-album-${index}`} musica={item} largura={larguraJanela} />;
        },
        [larguraJanela]
    );

    return (
        <ThemedView style={styles.modalContainer} onLayout={onLayoutHandler}>
            <View style={[styles.conteudo, { top: insets.top }]}>
                {/* <ThemedView style={styles.conteudo}> */}
                <ThemedView style={styles.header}>
                    <ThemedPressable style={styles.headerLeft} onPress={onPressBack}>
                        <MaterialIcons
                            size={24}
                            style={{ color: parseToken(temaAtivo, "texto.primario") }}
                            name={"arrow-back"}
                            //name={"arrow-downward"}
                        />
                    </ThemedPressable>
                    <ThemedText style={styles.headerTitle}>Reproduzindo</ThemedText>
                </ThemedView>
                {/* </ThemedView> */}
                <ThemedView style={styles.conteudoGeral}>
                    <View style={styles.espacador} />
                    <FlatList
                        data={mkMusicas}
                        renderItem={renderItem}
                        keyExtractor={(item) => `musicas-reproduzindo-${item.id}`}
                        horizontal={true}
                        scrollEventThrottle={100}
                        maxToRenderPerBatch={4}
                        removeClippedSubviews
                        pagingEnabled
                        onMomentumScrollEnd={onMomentumScrollEndHandler}
                        ref={listRef}
                    />
                    <View style={{ height: 140 + insets.bottom, /*backgroundColor: '#f0f'*/ }}>
                        <View style={styles.textosCont}>
                            <ThemedText style={[Tipografias.texto12App, styles.txtAndamento]}>{"00:25"}</ThemedText>
                            <ThemedText style={[Tipografias.texto12App, styles.txtDuracao]}>
                                {musicaReproduzindo?.duracao}
                            </ThemedText>
                        </View>
                        <BarraAndamento
                            max={musicaReproduzindo?.duracao ?? 0}
                            value={tempo}
                            onChangeValue={onSeekHandler}
                        />
                        <View style={styles.botoesControles}>
                            <ThemedPressable style={styles.btnVoltar} rippleRadius={24} onPress={btnVoltarHandler}>
                                <MaterialCommunityIcons
                                    size={32}
                                    style={{ color: parseTokenParaString(temaAtivo, "texto.primario") }}
                                    name={"step-backward"}
                                />
                            </ThemedPressable>
                            <ThemedPressable style={styles.btnPlayStop} rippleRadius={30} onPress={btnPlayStopHandler}>
                                {statusReproducao === EstadosReproducao.REPRODUZINDO ? (
                                    <MaterialIcons
                                        size={52}
                                        style={{ color: parseTokenParaString(temaAtivo, "texto.primario") }}
                                        name={"play-circle-outline"}
                                    />
                                ) : (
                                    <MaterialIcons
                                        size={52}
                                        style={{ color: parseTokenParaString(temaAtivo, "texto.primario") }}
                                        name={"pause-circle-outline"}
                                    />
                                )}
                            </ThemedPressable>
                            <ThemedPressable style={styles.btnAvancar} rippleRadius={24} onPress={btnAvancarHandler}>
                                <MaterialCommunityIcons
                                    size={32}
                                    style={{ color: parseTokenParaString(temaAtivo, "texto.primario") }}
                                    name={"step-forward"}
                                />
                            </ThemedPressable>
                        </View>
                    </View>
                    {/* <Text style={{backgroundColor: '#fff'}}>{JSON.stringify(insets)}</Text> */}
                    <View style={{ height: insets.bottom }} />
                </ThemedView>
            </View>
            <ThemedView style={[styles.capaFundo, { top: insets.top }]}>
                {capaBg ? (
                    <Image source={{ uri: capaBg }} style={styles.capaAlbumFundo} blurRadius={4} resizeMode="contain" />
                ) : (
                    <Image
                        source={require("@/assets/images/album_sem_capa.png")}
                        style={styles.capaAlbumFundo}
                        blurRadius={4}
                        resizeMode="contain"
                    />
                )}
            </ThemedView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        display: "flex",
        position: "relative",
        backgroundColor: "telas.background",
    },
    header: {
        height: 64,
        flexDirection: "row",
        backgroundColor: "modal.reproducao.camada",
        alignItems: "center",
    },
    headerLeft: {
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        color: "nav.header.titulo",
        fontSize: 18,
        fontFamily: "RobotoMedium",
    },
    conteudo: {
        flex: 1,
        position: "absolute",
        zIndex: 2,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    capaFundo: {
        flex: 1,
        position: "absolute",
        zIndex: 1,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: "center",
        justifyContent: "center",
        opacity: 0.2,
    },
    capaAlbumFundo: {
        aspectRatio: 1,
        height: "100%",
    },
    btnHeaderLeft: {
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    conteudoGeral: {
        flex: 1,
    },
    espacador: {
        height: "8%",
    },
    botoesControles: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        height: 84,
        
    },
    btnPlayStop: {
        width: 60,
        height: 60,
        alignItems: "center",
        justifyContent: "center",
    },
    btnVoltar: {
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    btnAvancar: {
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    textosCont: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        height: 16,
    },
    txtAndamento: {
        color: "texto.secundario",
    },
    txtDuracao: {
        color: "texto.terciario",
    },
});
