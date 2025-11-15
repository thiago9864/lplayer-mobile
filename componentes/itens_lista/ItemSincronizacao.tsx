import { Tipografias } from "@/constantes/tipografias";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import ThemedPressable from "../basicos/ThemedPressable";
import ThemedText from "../basicos/ThemedText";
import ThemedView from "../basicos/ThemedView";

interface ItemSincronizacaoProps {
    id: number;
    nome: string;
    online: boolean;
    onPressSincronizar: (id: number) => void;
    onPressApagar: (id: number) => void;
}

export default function ItemSincronizacao(props: ItemSincronizacaoProps) {
    const { temaAtivo } = useAppContext();

    const onPressSincronizarHandler = () => {
        if (props.online) {
            props.onPressSincronizar(props.id);
        }
    };

    const onPressApagarHandler = () => {
        props.onPressApagar(props.id);
    };

    return (
        <View style={styles.itemSincronizar}>
            <View style={styles.iconeCont}>
                <ThemedView
                    style={[
                        styles.iconeOnline,
                        { backgroundColor: parseToken(temaAtivo, props.online ? "primaria" : "texto.desabilitado") },
                    ]}
                />
            </View>

            <ThemedText
                style={[
                    Tipografias.listaItemApp,
                    { color: parseToken(temaAtivo, props.online ? "texto.primario" : "texto.desabilitado") },
                ]}>
                {props.nome}
            </ThemedText>

            <View style={styles.espacador} />

            <ThemedPressable style={styles.btnSincronizar} onPress={onPressSincronizarHandler} disabled={!props.online}>
                <MaterialIcons
                    size={24}
                    style={{ color: parseToken(temaAtivo, props.online ? "texto.primario" : "texto.desabilitado") }}
                    name={"sync"}
                />
            </ThemedPressable>

            <ThemedPressable style={styles.btnApagar} onPress={onPressApagarHandler}>
                <MaterialIcons size={24} style={{ color: parseToken(temaAtivo, "texto.primario") }} name={"delete"} />
            </ThemedPressable>
        </View>
    );
}

const styles = StyleSheet.create({
    itemSincronizar: {
        position: "relative",
        flexDirection: "row",
        alignItems: "center",
        height: 55,
    },
    btnSincronizar: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    btnApagar: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    iconeCont: {
        width: 48,
        height: 48,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16
    },
    iconeOnline: {
        width: 16,
        height: 16,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
    },
    espacador: {
        flex: 1,
    },
});
