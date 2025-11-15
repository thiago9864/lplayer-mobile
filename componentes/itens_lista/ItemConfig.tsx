import { Tipografias } from "@/constantes/tipografias";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import ThemedPressable from "../basicos/ThemedPressable";
import ThemedText from "../basicos/ThemedText";

interface ItemConfigProps {
    id: string;
    titulo: string;
    subTitulo: string;
    onPress: (id: string) => void;
}

export default function ItemConfig(props: ItemConfigProps) {
    const { temaAtivo } = useAppContext();
    const onPressHandler = () => {
        props.onPress(props.id);
    };
    return (
        <ThemedPressable style={styles.itemConfig} onPress={onPressHandler}>
            <View>
                <ThemedText style={[Tipografias.listaHeaderApp, styles.titulo]}>{props.titulo}</ThemedText>
                <ThemedText style={[Tipografias.listaItem, styles.subtitulo]}>{props.subTitulo}</ThemedText>
            </View>
            <View style={styles.iconeCont}>
                <MaterialIcons
                    size={24}
                    style={{ color: parseToken(temaAtivo, "texto.primario") }}
                    name={"navigate-next"}
                />
            </View>
        </ThemedPressable>
    );
}

const styles = StyleSheet.create({
    itemConfig: {
        position: "relative",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: 'space-between',
        paddingLeft: 16,
        height: 55,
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
        justifyContent: 'center',
        alignItems: 'center'
    },
});
