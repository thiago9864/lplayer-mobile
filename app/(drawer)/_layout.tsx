import MusicaReproduzindo from "@/componentes/MusicaReproduzindo";
import { CustomDrawerContent } from "@/componentes/navegacao/CustomDrawerContent";
import { materialDrawerIcon } from "@/componentes/navegacao/DrawerIcon";
import { HeaderButton } from "@/componentes/navegacao/HeaderButton";
import { useAppContext } from "@/context/AppContext";
import { parseToken, parseTokenParaString } from "@/utils/StyleSheetHelpers";
import { DrawerHeaderProps, DrawerNavigationOptions } from "@react-navigation/drawer";
import { getHeaderTitle, Header } from "@react-navigation/elements";
import { setDefaultOptions } from "date-fns";
import { ptBR } from "date-fns/locale";
import { SplashScreen } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { JSX } from "react";
import { View } from "react-native";

SplashScreen.preventAutoHideAsync();

setDefaultOptions({ locale: ptBR });

export default function DrawerLayout() {
    
    const { temaAtivo, abreModalReproduzindo } = useAppContext();

    const drawerScreenOptions: DrawerNavigationOptions = {
        drawerStyle: {
            backgroundColor: parseToken(temaAtivo, "nav.drawer.fundo"),
        },
        drawerLabelStyle: {
            //color: temaAtivo["drawer-icon-default"],
            fontSize: 18,
            fontFamily: "RobotoMedium",
        },
        headerStyle: {
            backgroundColor: parseToken(temaAtivo, "nav.background"),
        },
        headerTitleStyle: {
            color: parseToken(temaAtivo, "nav.header.titulo"),
            fontSize: 18,
            fontFamily: "RobotoMedium",
        },
        header: ({ navigation, route, options }: DrawerHeaderProps): JSX.Element => {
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
                        //height: getCustomHeaderHeight(),
                    }}
                />
            );
        },
        drawerInactiveTintColor: parseTokenParaString(temaAtivo, "nav.drawer.padrao"),
        drawerActiveTintColor: parseTokenParaString(temaAtivo, "nav.item.ativo"),
        drawerActiveBackgroundColor: parseTokenParaString(temaAtivo, "nav.item.fundo.ativo"),
    };

    // useEffect(() => {
    //     if (abreModalReproduzindo) {
    //         nav.navigate("modalReproduzindo");
    //     }
    // }, [abreModalReproduzindo]);

    return (
        <View style={{ flex: 1 }}>
            <Drawer drawerContent={CustomDrawerContent} screenOptions={drawerScreenOptions} initialRouteName="main">
                <Drawer.Screen
                    name="main"
                    options={{
                        title: "LPlayer",
                        headerShown: false,
                        drawerIcon: (props) => materialDrawerIcon(props, "home", temaAtivo),
                    }}
                />
                <Drawer.Screen
                    name="config"
                    options={{
                        title: "Configurações",
                        headerShown: false,
                        drawerIcon: (props) => materialDrawerIcon(props, "settings", temaAtivo),
                    }}
                />
                <Drawer.Screen
                    name="sobre"
                    options={{
                        drawerLabel: "Sobre",
                        title: "Sobre o LPlayer",
                        drawerIcon: (props) => materialDrawerIcon(props, "info-outline", temaAtivo),
                    }}
                />
            </Drawer>
            <MusicaReproduzindo />
        </View>
    );
}
