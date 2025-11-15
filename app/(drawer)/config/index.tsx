import ThemedView from "@/componentes/basicos/ThemedView";
import ItemConfig from "@/componentes/itens_lista/ItemConfig";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { router } from "expo-router";
import { useCallback } from "react";
import { FlatList, StyleSheet } from "react-native";

const configuracoes = [
    {
        id: "fonte-audio",
        titulo: "Fonte de audio",
        subtitulo: "Adicionar e remover pasta de mídia",
    },
    {
        id: "sincronizacao",
        titulo: "Sincronização",
        subtitulo: "Adicionar e remover dispositivos",
    },
    {
        id: "aparencia",
        titulo: "Aparência",
        subtitulo: "Tema de cores",
    },
];

type ConfigTipo = (typeof configuracoes)[0];

export default function ConfiguracoesScreen() {
    const { temaAtivo } = useAppContext();

    const onPressHandler = (id: string) => {
        switch (id) {
            case "fonte-audio":
                router.navigate("/config/fonte_audio");
                break;
            case "sincronizacao":
                router.navigate("/config/sincronizacao");
                break;
            case "aparencia":
                router.navigate("/config/aparencia");
                break;
        }
    };

    const renderItem = useCallback(({ item, index }: { item: ConfigTipo; index: number }) => {
        return (
            <ItemConfig
                key={`item-musica-album-${index}`}
                id={item.id}
                titulo={item.titulo}
                subTitulo={item.subtitulo}
                onPress={onPressHandler}
            />
        );
    }, []);

    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <FlatList
                data={configuracoes}
                renderItem={renderItem}
                keyExtractor={(item) => `artistas-${item.id}`}
                removeClippedSubviews
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
});
