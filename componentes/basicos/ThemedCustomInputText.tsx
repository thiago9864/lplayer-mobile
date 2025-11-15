import { useAppContext } from "@/context/AppContext";
import { parseToken, transformaEstilo } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import { ForwardedRef, forwardRef, useEffect, useState } from "react";
import {
    Pressable,
    StyleProp,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TextStyle,
    View,
    ViewStyle,
} from "react-native";
import ThemedText from "./ThemedText";

interface ThemedInputTextProps extends TextInputProps {
    onChangeText?: (text: string) => void | ((masked: string, unmasked: string) => void);
    label?: string;
    error?: string;
    isTouched?: boolean;
    disabled?: boolean;
    textStyle?: StyleProp<TextStyle>;
    show?: boolean;
    fullWidth?: boolean;
    secureTextEntry?: boolean;
}

const ThemedInputText = forwardRef(
    (
        {
            label,
            error,
            isTouched,
            style,
            disabled,
            textStyle,
            show,
            fullWidth,
            onChangeText,
            secureTextEntry,
            ...otherProps
        }: ThemedInputTextProps,
        ref
    ) => {
        const { temaAtivo } = useAppContext();
        const [ocultarSenha, setOcultarSenha] = useState(true);

        const showFeedback = Boolean(error) && Boolean(isTouched);
        const borderColor = parseToken(temaAtivo, showFeedback ? "botao.negacao" : "primaria");

        // Controla o tempo em que a senha fica visível
        useEffect(() => {
            let ind = setTimeout(() => {
                setOcultarSenha(true);
            }, 5000);
            return () => {
                clearTimeout(ind);
            };
        }, [ocultarSenha]);

        let inputTextStyle: StyleProp<TextStyle>[] = [
            styles.inputText,
            {
                color: parseToken(temaAtivo, disabled ? "texto.desabilitado" : "inputtext.cor"),
                borderColor,
                backgroundColor: parseToken(temaAtivo, "inputtext.fundo"),
            },
        ];
        if (textStyle) {
            inputTextStyle.push(transformaEstilo(textStyle, temaAtivo));
        }

        const onPressMostarSenha = () => {
            setOcultarSenha(!ocultarSenha);
        };

        return (
            <View
                style={[styles.container, { width: fullWidth ? "100%" : "auto" }, style as StyleProp<ViewStyle>]}
                ref={ref as ForwardedRef<View>}>
                {label ? <ThemedText style={styles.label}>{label}</ThemedText> : null}
                <View>
                    <TextInput
                        style={inputTextStyle}
                        placeholderTextColor={parseToken(temaAtivo, "texto.placeholder")}
                        onChangeText={onChangeText}
                        secureTextEntry={ocultarSenha && secureTextEntry}
                        editable={!disabled}
                        {...otherProps}
                    />

                    {secureTextEntry ? (
                        <Pressable style={styles.mostrarSenha} onPress={onPressMostarSenha}>
                            <MaterialIcons
                                size={24}
                                style={{ color: borderColor }}
                                name={ocultarSenha ? "visibility-off" : "visibility"}
                            />
                        </Pressable>
                    ) : null}
                </View>
                {showFeedback ? (
                    <View style={[styles.feedback, { backgroundColor: parseToken(temaAtivo, "botao.negacao.fundo") }]}>
                        <Text style={[styles.feedbackText, { color: parseToken(temaAtivo, "texto.feedback") }]}>
                            {error}
                        </Text>
                    </View>
                ) : null}
            </View>
        );
    }
);

ThemedInputText.displayName = "ThemedInputText";

export default ThemedInputText;
export const INPUT_TEXT_HEIGHT = 44;

const styles = StyleSheet.create({
    container: {
        position: "relative",
        height: "auto",
    },
    inputText: {
        height: INPUT_TEXT_HEIGHT,
        borderWidth: 1,
        padding: 10,
        borderRadius: 6,
        fontSize: 16,
        textAlign: "left",
        verticalAlign: "top",
        fontFamily: "RobotoRegular",
    },
    feedback: {
        alignSelf: "flex-start",
        //width: "auto",
        marginLeft: 16,
        paddingHorizontal: 8,
        paddingTop: 1,
        paddingBottom: 4,
        borderRadius: 5,
    },
    feedbackText: {
        fontSize: 13,
    },
    mostrarSenha: {
        position: "absolute",
        height: INPUT_TEXT_HEIGHT,
        width: INPUT_TEXT_HEIGHT,
        shadowColor: "transparent",
        right: 0,
        justifyContent: "center",
        alignItems: "center",
    },
    iconeOlho: {
        margin: 0,
    },
    label: {
        fontSize: 16,
        color: "texto.primario",
        paddingBottom: 5,
    },
});
