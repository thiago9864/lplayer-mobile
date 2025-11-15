// import { getCustomHeaderHeight } from "@/constantes/valores";
// import { DrawerHeaderProps, DrawerNavigationProp } from "@react-navigation/drawer";
// import { getHeaderTitle, Header } from "@react-navigation/elements";
// import { ParamListBase } from "@react-navigation/native";
// import { router } from "expo-router";
// import { JSX } from "react";
// import { Platform } from "react-native";
// import { HeaderButton } from "./HeaderButton";

/*

export const customHeader = ({ navigation, route, options }: DrawerHeaderProps): JSX.Element => {
    return (
        <Header
            {...options}
            title={getHeaderTitle(options, route.name)}
            headerLeft={(props) => {
                return headerMenuLeft(navigation);
            }}
            headerStyle={{
                ...(options.headerStyle as any),
                height: getCustomHeaderHeight()
            }}
        />

        // <Header
        //     {...options}
        //     headerStyle={{
        //         ...options.headerStyle,
        //         height: getCustomHeaderHeight(),
        //     }}
        // />
    );
};

export const headerMenuLeft = (navigation: DrawerNavigationProp<ParamListBase, string, undefined>): JSX.Element => {
    return (
        <HeaderButton
            onPress={() => {
                navigation.openDrawer();
            }}
            ioniconsName="menu"
        />
    );
};

export const headerBackLeft = (): JSX.Element => {
    return (
        <HeaderButton
            onPress={() => {
                if (router.canGoBack()) {
                    router.back();
                }
            }}
            ioniconsName={Platform.OS === "ios" || Platform.OS === "macos" ? "chevron-back-outline" : "arrow-back"}
        />
    );
};
*/
