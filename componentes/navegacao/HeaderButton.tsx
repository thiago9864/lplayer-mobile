import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ComponentProps } from "react";
import { GestureResponderEvent, Pressable, View } from "react-native";

interface HeaderButtonProps extends ComponentProps<"view"> {
    onPress: (event: GestureResponderEvent) => void;
    ioniconsName: keyof typeof Ionicons.glyphMap;
    style?: any;
}

export function HeaderButton(props: HeaderButtonProps) {
    const { alturaHeader, temaAtivo } = useAppContext();

    return (
        <Pressable onPress={props.onPress} style={[props.style, { height: alturaHeader, justifyContent: "center" }]}>
            <View style={{ padding: 16 }}>
                <Ionicons name={props.ioniconsName} size={24} color={parseToken(temaAtivo, "nav.header.titulo")} />
            </View>
        </Pressable>
    );
}
