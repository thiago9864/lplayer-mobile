import { HeaderButton } from "@/componentes/navegacao/HeaderButton";
import { useAppContext } from "@/context/AppContext";
import { parseTokenParaString } from "@/utils/StyleSheetHelpers";
import { getHeaderTitle, Header } from "@react-navigation/elements";
import { Stack } from "expo-router";
import { JSX } from "react";

export default function ConfigStack() {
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
    };

    const menuHeader = ({ navigation, route, options }: any): JSX.Element => {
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
                    ...(options.headerStyle as any),
                   // height: getCustomHeaderHeight(),
                }}
            />
        );
    };

    const backHeader = ({ navigation, route, options }: any): JSX.Element => {
        return (
            <Header
                {...options}
                title={getHeaderTitle(options, route.name)}
                headerLeft={(props) => {
                    return <HeaderButton onPress={navigation.goBack} ioniconsName="arrow-back" />;
                }}
                headerStyle={{
                    ...(options.headerStyle as any),
                    //height: getCustomHeaderHeight(),
                }}
            />
        );
    };

    return (
        <Stack screenOptions={stackScreenOptions}>
            <Stack.Screen
                name="index"
                options={{
                    title: "Configurações",
                    header: menuHeader,
                }}
            />
            <Stack.Screen
                name="fonte_audio"
                options={{
                    title: "Fontes de audio",
                    header: backHeader,
                }}
            />
            <Stack.Screen
                name="sincronizacao"
                options={{
                    title: "Sincronização",
                    header: backHeader,
                }}
            />
            <Stack.Screen
                name="aparencia"
                options={{
                    title: "Aparência",
                    header: backHeader,
                }}
            />
        </Stack>
    );
}
