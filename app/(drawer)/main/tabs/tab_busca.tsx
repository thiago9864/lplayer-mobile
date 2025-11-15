import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedView from "@/componentes/basicos/ThemedView";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { Tipografias } from "@/constantes/tipografias";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { StyleSheet } from "react-native";

export default function TabBusca() {
    const navigation = useNavigation();
    const { temaAtivo } = useAppContext();

    useEffect(() => {
        navigation.navigate("Busca");
    }, []);

    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <ThemedText style={{ ...Tipografias.texto18App, color: "texto.primario" }}>TabBusca</ThemedText>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
});
