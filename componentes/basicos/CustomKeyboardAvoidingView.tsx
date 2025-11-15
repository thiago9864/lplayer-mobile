import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { useEffect, useState } from "react";
import { Keyboard, KeyboardEvent, Platform, View, ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CustomKeyboardAvoidingView({ children }: ViewProps) {
    const [alturaTeclado, setAlturaTeclado] = useState<number>(0);
    const insets = useSafeAreaInsets();
    const { temaAtivo } = useAppContext();

    const keyboardDidShowHandler = (e: KeyboardEvent) => {
        setAlturaTeclado(e.endCoordinates.height);
    };
    const keyboardDidHideHandler = (e: KeyboardEvent) => {
        setAlturaTeclado(0);
    };

    useEffect(() => {
        const keyboardShowListener = Keyboard.addListener("keyboardDidShow", keyboardDidShowHandler);
        const keyboardHideListener = Keyboard.addListener("keyboardDidHide", keyboardDidHideHandler);
        return () => {
            keyboardShowListener.remove();
            keyboardHideListener.remove();
        };
    }, []);

    console.log("insets", Platform.Version, insets);

    return (
        <View
            style={{
                flex: 1,
                position: "relative",
                backgroundColor: parseToken(temaAtivo, 'nav.background'),
                //backgroundColor: "#f0f",
                paddingBottom: insets.bottom + alturaTeclado,
                margin: 0,
            }}>
            {children}
        </View>
    );

    // return (
    //     <View style={{ position: "relative", flex: 1, padding: 0, margin: 0, backgroundColor: "#f0f" }}>
    //         <View
    //             style={{
    //                 position: "absolute",
    //                 left: insets.left,
    //                 right: insets.right,
    //                 top: -24,
    //                 bottom: insets.bottom + alturaTeclado,
    //             }}>
    //             {children}
    //         </View>
    //     </View>
    // );
}
