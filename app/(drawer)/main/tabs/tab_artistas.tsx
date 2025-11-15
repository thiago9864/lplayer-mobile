import ThemedView from "@/componentes/basicos/ThemedView";
import ItemArtista from "@/componentes/itens_lista/ItemArtista";
import { ListaSemDados } from "@/componentes/itens_lista/ListaSemDados";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { ArtistaTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { useNavigation } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { FlatList, Image, LayoutChangeEvent, StyleSheet, View } from "react-native";

const mkArtistas = new Array(19).fill(null).map((_, i) => {
    return {
        id: i,
        nome: `Artista ${i}`,
        capa: i % 7 !== 0 ? Image.resolveAssetSource(require("@/assets/images/capaTeste.jpg")).uri : undefined,
    };
});

const NUM_COLUNAS = 3;

export default function TabArtistas() {
    const nav = useNavigation();
    const { temaAtivo, artistaSelecionado, setArtistaSelecionado } = useAppContext();

    const [artistas, setArtistas] = useState<ArtistaTipo[]>([]);
    const [larguraJanela, setLarguraJanela] = useState<number>(0);

    useEffect(() => {
        setArtistas(mkArtistas);
    }, []);

    const onPressArtistaHandler = (artista: ArtistaTipo, redirecionar: boolean) => {
        if (artistaSelecionado?.id !== artista.id) {
            setArtistaSelecionado(artista);
            if (redirecionar) {
                console.log("redirect");
                nav.navigate("Albuns");
            }
        } else {
            setArtistaSelecionado(undefined);
        }
    };

    const onLayoutHandler = (event: LayoutChangeEvent) => {
        setLarguraJanela(event.nativeEvent.layout.width);
    };

    const renderItem = useCallback(
        ({ item, index }: { item: ArtistaTipo; index: number }) => {
            return (
                <ItemArtista
                    key={`item-musica-album-${index}`}
                    artista={item}
                    largura={(larguraJanela - 32 - 8 * (NUM_COLUNAS - 1)) / NUM_COLUNAS}
                    selecionado={artistaSelecionado?.id === item.id}
                    onPressArtista={onPressArtistaHandler}
                />
            );
        },
        [artistaSelecionado, larguraJanela]
    );

    return (
        <ThemedView style={styles.pageContainer} onLayout={onLayoutHandler}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <FlatList
                data={artistas}
                renderItem={renderItem}
                keyExtractor={(item) => `artistas-${item.id}`}
                numColumns={NUM_COLUNAS}
                horizontal={false}
                scrollEventThrottle={100}
                columnWrapperStyle={{ gap: 8 }}
                removeClippedSubviews
                ListEmptyComponent={() => <ListaSemDados mensagem="Adicione fontes de áudio" />}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    separador: {
        height: 8,
    },
});
