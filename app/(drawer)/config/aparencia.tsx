import ThemedView from "@/componentes/basicos/ThemedView";
import ItemAparencia from "@/componentes/itens_lista/ItemAparencia";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { TemasOpcaoTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { useCallback } from "react";
import { FlatList, StyleSheet } from "react-native";

export default function AparenciaScreen() {
    const { temaAtivo, temaAtivoIndice, temasDisponiveis, setTemaAtivo } = useAppContext();

    const onPressMarcarHandler = (indice: number) => {
        setTemaAtivo(indice);
    };

    const renderItem = useCallback(({ item, index }: { item: TemasOpcaoTipo; index: number }) => {
        return (
            <ItemAparencia
                id={index}
                key={`item-fonte-audio-${index}`}
                titulo={item.nome}
                selecionado={index === temaAtivoIndice}
                onPressMarcar={onPressMarcarHandler}
            />
        );
    }, [temaAtivoIndice]);

    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <FlatList data={temasDisponiveis} renderItem={renderItem} removeClippedSubviews />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
});
