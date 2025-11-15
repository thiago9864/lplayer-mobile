import { useAppContext } from "@/context/AppContext";
import { parseToken, transformaEstilo } from "@/utils/StyleSheetHelpers";
import { forwardRef, useState } from "react";
import {
    ActivityIndicator,
    GestureResponderEvent,
    Pressable,
    PressableAndroidRippleConfig,
    PressableProps,
    StyleProp,
    StyleSheet,
    Text,
    TextStyle,
    ViewStyle,
} from "react-native";

interface ThemedButtonProps extends PressableProps {
    title: string;
    color: string;
    pressedColor: string;
    titleColor: string;
    variant: "filled" | "outlined" | "text";
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    show?: boolean;
    showLoading?: boolean;
    fullWidth?: boolean;
    androidRipple?: PressableAndroidRippleConfig | null;
}

const ThemedButton = forwardRef(
    (
        {
            title,
            color,
            pressedColor,
            titleColor,
            variant,
            style,
            textStyle,
            disabled,
            show,
            showLoading,
            fullWidth,
            onPressIn,
            onPressOut,
            androidRipple,
            ...otherProps
        }: ThemedButtonProps,
        ref
    ) => {
        const { temaAtivo } = useAppContext();
        const [pressed, setPressed] = useState(false);

        let viewStyle: StyleProp<ViewStyle>[] = [
            styles[`button_${variant}`],
            {
                display: show === null || show === undefined || show ? "flex" : "none",
                width: fullWidth ? "100%" : "auto",
                alignSelf: variant === "text" ? "flex-start" : "center",
            },
        ];
        if (style) {
            viewStyle.push(transformaEstilo(style, temaAtivo));
        }

        let titleStyle: StyleProp<TextStyle>[] = [styles.text, { color: parseToken(temaAtivo, titleColor) }];
        if (textStyle) {
            titleStyle.push(transformaEstilo(textStyle, temaAtivo));
        }

        const onPressInHandler = (event: GestureResponderEvent) => {
            if (!disabled) {
                if (onPressIn) {
                    onPressIn(event);
                }
                setPressed(true);
            }
        };

        const onPressOutHandler = (event: GestureResponderEvent) => {
            if (!disabled) {
                if (onPressOut) {
                    onPressOut(event);
                }
                setPressed(false);
            }
        };

        if (disabled) {
            color = "botao-disabled";
            pressedColor = "botao-disabled";
        }

        let buttonColor: StyleProp<ViewStyle> = {};
        let mainColor = parseToken(temaAtivo, pressed ? pressedColor : color);

        if (variant === "filled") {
            buttonColor = { backgroundColor: mainColor };
        } else if (variant === "outlined") {
            if (disabled) {
                titleColor = "botao-disabled";
            }
            buttonColor = {
                borderColor: mainColor,
                borderWidth: 1,
                borderRadius: 24,
                backgroundColor: pressed ? `${String(parseToken(temaAtivo, pressedColor))}11` : "transparent",
            };
        } else {
            if (disabled) {
                titleColor = "botao-disabled";
            }
            buttonColor = {
                backgroundColor: pressed ? `${String(parseToken(temaAtivo, pressedColor))}11` : "transparent",
                borderBottomColor: mainColor,
                borderBottomWidth: 1,
            };
        }
        viewStyle.push(buttonColor);
        return (
            <Pressable
                {...otherProps}
                style={viewStyle}
                onPressIn={onPressInHandler}
                onPressOut={onPressOutHandler}
                android_ripple={androidRipple}
                disabled={disabled}>
                <Text style={titleStyle} adjustsFontSizeToFit>
                    {title}
                </Text>
                {showLoading ? (
                    <ActivityIndicator style={styles.activity} size="small" color={parseToken(temaAtivo, titleColor)} />
                ) : null}
            </Pressable>
        );
    }
);

ThemedButton.displayName = "ThemedButton";
export default ThemedButton;
const BUTTON_HEIGHT = 44;

const styles = StyleSheet.create({
    button_filled: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 32,
        height: BUTTON_HEIGHT,
        borderRadius: 5,
        elevation: 3,
    },
    button_outlined: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        height: BUTTON_HEIGHT,
        paddingHorizontal: 20,
        borderRadius: 5,
        elevation: 3,
        shadowColor: "transparent",
    },
    button_text: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 0,
        paddingHorizontal: 0,
        borderRadius: 0,
        elevation: 3,
        shadowColor: "transparent",
        //height: 23,
    },
    text: {
        fontSize: 16,
        lineHeight: 21,
        fontFamily: "RobotoMedium",
        letterSpacing: 0.25,
        textAlign: "center",
    },
    activity: {
        marginLeft: 8,
    },
});
