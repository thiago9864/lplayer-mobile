import { Tipografias } from "@/constantes/tipografias";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import ThemedPressable from "../basicos/ThemedPressable";
import ThemedText from "../basicos/ThemedText";

interface ItemAparenciaProps {
    id: number;
    titulo: string;
    selecionado: boolean;
    onPressMarcar: (id: number) => void;
}

export default function ItemAparencia(props: ItemAparenciaProps) {
    const { temaAtivo } = useAppContext();

    const onPressMarcarHandler = () => {
        props.onPressMarcar(props.id);
    };

    return (
        <View style={styles.itemConfig}>
            <ThemedPressable style={styles.btnMarcar} onPress={onPressMarcarHandler}>
                <View style={styles.iconeCheckbox}>
                    <MaterialIcons
                        size={24}
                        style={{ color: parseToken(temaAtivo, "texto.primario") }}
                        name={props.selecionado ? "radio-button-checked" : "radio-button-off"}
                    />
                </View>
            </ThemedPressable>
            <ThemedText style={[Tipografias.listaItemApp, styles.titulo]}>{props.titulo}</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    itemConfig: {
        position: "relative",
        flexDirection: "row",
        alignItems: "center",
        height: 55,
    },
    btnMarcar: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    btnProximo: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    titulo: {
        color: "texto.primario",
    },
    iconeCheckbox: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
});
