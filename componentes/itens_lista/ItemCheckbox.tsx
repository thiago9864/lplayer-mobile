import { Tipografias } from "@/constantes/tipografias";
import { EstadosItemCheckbox } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import ThemedPressable from "../basicos/ThemedPressable";
import ThemedText from "../basicos/ThemedText";

interface ItemCheckboxProps {
    id: number;
    titulo: string;
    estado: EstadosItemCheckbox;
    temProximo: boolean;
    onPressMarcar: (id: number) => void;
    onPressProximo: (id: number) => void;
}

export default function ItemCheckbox(props: ItemCheckboxProps) {
    const { temaAtivo } = useAppContext();

    const onPressProximoHandler = () => {
        if (props.temProximo) {
            props.onPressProximo(props.id);
        }
    };

    const onPressMarcarHandler = () => {
        props.onPressMarcar(props.id);
    };

    let iconeCheck: keyof typeof MaterialIcons.glyphMap | undefined;

    switch (props.estado) {
        case EstadosItemCheckbox.INDETERMINADO:
            iconeCheck = "indeterminate-check-box";
            break;
        case EstadosItemCheckbox.MARCADO:
            iconeCheck = "check-box";
            break;
        default:
            iconeCheck = "check-box-outline-blank";
    }

    return (
        <View style={styles.itemConfig}>
            <ThemedPressable style={styles.btnMarcar} onPress={onPressMarcarHandler}>
                <View style={styles.iconeCheckbox}>
                    <MaterialIcons
                        size={24}
                        style={{ color: parseToken(temaAtivo, "texto.primario") }}
                        name={iconeCheck}
                    />
                </View>
            </ThemedPressable>

            <ThemedText style={[Tipografias.listaItemApp, styles.titulo]}>{props.titulo}</ThemedText>

            <View style={styles.espacador} />
            {props.temProximo ? (
                <ThemedPressable style={styles.btnProximo} onPress={onPressProximoHandler}>
                    <View style={styles.iconeCont}>
                        <MaterialIcons
                            size={24}
                            style={{ color: parseToken(temaAtivo, "texto.primario") }}
                            name={"navigate-next"}
                        />
                    </View>
                </ThemedPressable>
            ) : null}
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
    subtitulo: {
        color: "texto.secundario",
    },
    iconeCont: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    iconeCheckbox: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    espacador: {
        flex: 1,
    },
});
