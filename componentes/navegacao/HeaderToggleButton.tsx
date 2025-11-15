import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ComponentProps } from "react";
import { GestureResponderEvent, Pressable, View } from "react-native";

interface HeaderToggleButtonProps extends ComponentProps<"view"> {
    onPress: (event: GestureResponderEvent, pressed: boolean) => void;
    pressed: boolean;
    ioniconsName: keyof typeof Ionicons.glyphMap;
    ioniconsOnPressName: keyof typeof Ionicons.glyphMap;
}

export function HeaderToggleButton(props: HeaderToggleButtonProps) {
    const { temaAtivo } = useAppContext();
    let iconName = props.ioniconsName;

    const androidRippleImgConfig = {
        color: parseToken(temaAtivo, "android.ripple.fundo"),
        foreground: false,
        borderless: false,
    };

    if (props.ioniconsOnPressName && props.pressed) {
        iconName = props.ioniconsOnPressName;
    }

    const onPress = (event: GestureResponderEvent) => {
        props.onPress(event, !props.pressed);
    };

    return (
        <Pressable onPressIn={onPress} android_ripple={androidRippleImgConfig}>
            <View style={{ padding: 16 }}>
                <Ionicons name={iconName} size={24} color={parseToken(temaAtivo, "nav.header.titulo")} />
            </View>
        </Pressable>
    );
}
