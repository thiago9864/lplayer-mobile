import { StyleProp, StyleSheet, View, ViewProps, ViewStyle } from "react-native";
import ThemedText from "../basicos/ThemedText";

export interface WrapperPropsSemDadosComponent extends ViewProps {
    mensagem: string;
    style?: StyleProp<ViewStyle>;
}

export function ListaSemDados({ mensagem, style, ...otherProps }: WrapperPropsSemDadosComponent) {
    return (
        <View style={[styles.semDadosContainer, style]} {...otherProps}>
            <ThemedText style={styles.txtSemDados}>{mensagem}</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    semDadosContainer: {
        flex: 1,
        width: "100%",
        height: 50,
        minHeight: 50,
        justifyContent: "center",
        alignItems: "center",
    },
    txtSemDados: {
        fontSize: 15,
        color: "texto.secundario",
        textAlign: "center",
        fontFamily: "RobotoRegular",
    },
});
