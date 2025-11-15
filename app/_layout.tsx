import CustomKeyboardAvoidingView from "@/componentes/basicos/CustomKeyboardAvoidingView";
import AppContextProvider from "@/context/AppContextProvider";
import { setDefaultOptions } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

SplashScreen.preventAutoHideAsync();

setDefaultOptions({ locale: ptBR });

export default function RootLayout() {
    const [loaded, error] = useFonts({
        RobotoRegular: require("../assets/fonts/RobotoRegular.ttf"),
        RobotoMedium: require("../assets/fonts/RobotoMedium.ttf"),
        RobotoItalic: require("../assets/fonts/RobotoItalic.ttf"),
        RobotoMediumItalic: require("../assets/fonts/RobotoMediumItalic.ttf"),
        RobotoBold: require("../assets/fonts/RobotoBold.ttf"),
        RobotoBoldItalic: require("../assets/fonts/RobotoBoldItalic.ttf"),
    });

    useEffect(() => {
        if (loaded || error) {
            SplashScreen.hideAsync();
        }
    }, [loaded, error]);

    if (!loaded && !error) {
        return null;
    }

    return (
        <GestureHandlerRootView style={{ flex: 1.0 }}>
            <AppContextProvider>
                <CustomKeyboardAvoidingView>
                    {/* <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flexGrow:1, flexShrink: 1 }} > */}
                    <Stack>
                        <Stack.Screen name="index" options={{ headerShown: false }} redirect />
                        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
                        <Stack.Screen
                            name="modalAddPlaylist"
                            options={{
                                presentation: "formSheet",
                                sheetAllowedDetents: "fitToContents",
                                headerShown: false,
                                contentStyle: {
                                    backgroundColor: "painel.background",
                                },
                            }}
                        />
                        <Stack.Screen
                            name="modalEditarPlaylist"
                            options={{
                                presentation: "formSheet",
                                sheetAllowedDetents: "fitToContents",
                                headerShown: false,
                                contentStyle: {
                                    backgroundColor: "painel.background",
                                },
                            }}
                        />
                        <Stack.Screen
                            name="modalReproduzindo"
                            options={{
                                presentation: "containedModal",
                                headerShown: false,
                                contentStyle: {
                                    backgroundColor: "telas.background",
                                },
                                animation: "slide_from_bottom",
                            }}
                        />
                    </Stack>
                    {/* </SafeAreaProvider> */}
                    {/* <View
                        style={{
                            position: "absolute",
                            left: 16,
                            top: 0,
                            bottom: "100%",
                            width: 1,
                            height: "100%",
                            backgroundColor: "#f00",
                            zIndex: 11000,
                        }}
                    />
                    <View
                        style={{
                            position: "absolute",
                            right: 16,
                            top: 0,
                            bottom: "100%",
                            width: 1,
                            height: "100%",
                            backgroundColor: "#f00",
                            zIndex: 11000,
                        }}
                    /> */}
                </CustomKeyboardAvoidingView>
                {/* </KeyboardAvoidingView> */}
            </AppContextProvider>
        </GestureHandlerRootView>
    );
}
