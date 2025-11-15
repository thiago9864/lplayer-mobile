import { HeaderButton } from "@/componentes/navegacao/HeaderButton";
import { useAppContext } from "@/context/AppContext";
import { parseTokenParaString } from "@/utils/StyleSheetHelpers";
import { getHeaderTitle, Header } from "@react-navigation/elements";
import { Stack } from "expo-router";
//import { Stack } from "expo-router";
import { JSX } from "react";
import { View } from "react-native";

export default function PlaylistStack() {
    const { temaAtivo } = useAppContext();

    const stackScreenOptions = {
        headerStyle: {
            backgroundColor: parseTokenParaString(temaAtivo, "nav.background"),
        },
        headerTitleStyle: {
            color: parseTokenParaString(temaAtivo, "nav.header.titulo"),
            fontSize: 18,
            fontFamily: "RobotoMedium",
        },
        headerTintColor: parseTokenParaString(temaAtivo, "nav.header.titulo"),
        headerShadowVisible: false
    };

    const menuHeader = ({ navigation, route, options }): JSX.Element => {
        return (
            <Header
                {...options}
                title={getHeaderTitle(options, route.name)}
                headerLeft={(props) => {
                    return (
                        <HeaderButton
                            onPress={() => {
                                navigation.openDrawer();
                            }}
                            ioniconsName="menu"
                        />
                    );
                }}
                headerStyle={{
                    ...options.headerStyle,
                    //height: getCustomHeaderHeight(),
                }}
            />
        );
    };

    const backHeader = ({ navigation, route, options }): JSX.Element => {
        return (
            <Header
                {...options}
                title={getHeaderTitle(options, route.name)}
                headerLeft={(props) => {
                    return <HeaderButton onPress={navigation.goBack} ioniconsName="arrow-back" />;
                }}
                headerStyle={{
                    ...options.headerStyle,
                    // height: getCustomHeaderHeight(),
                }}
            />
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#000" }}>
            <Stack screenOptions={stackScreenOptions}>
                <Stack.Screen name="tabs" options={{ title: "LPlayer", header: menuHeader }} />
                <Stack.Screen
                    name="detalhe_playlist/[playlist_id]"
                    options={{
                        title: "Detalhe Playlist",
                        header: backHeader,
                    }}
                />
            </Stack>
        </View>
    );
}
