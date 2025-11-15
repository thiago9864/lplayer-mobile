import { useAppContext } from "@/context/AppContext";
import { parseToken, transformaEstilo } from "@/utils/StyleSheetHelpers";
import { forwardRef } from "react";
import { Pressable, PressableProps } from "react-native";

interface ThemedPressableProps extends PressableProps {
    rippleRadius?: number;
    foreground?: boolean
}

const ThemedPressable = forwardRef(({ style, rippleRadius, foreground, ...otherProps }: ThemedPressableProps, ref) => {
    const { temaAtivo } = useAppContext();
    const styleProps = transformaEstilo(style, temaAtivo);
    return (
        <Pressable
            style={styleProps}
            {...otherProps}
            android_ripple={{
                color: parseToken(temaAtivo, "android.ripple.fundo"),
                foreground: Boolean(foreground),
                borderless: false,
                radius: rippleRadius,
            }}
        />
    );
});

ThemedPressable.displayName = "ThemedPressable";
export default ThemedPressable;
