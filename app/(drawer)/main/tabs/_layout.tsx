import { Tipografias } from "@/constantes/tipografias";
import { useAppContext } from "@/context/AppContext";
import { parseTokenParaString } from "@/utils/StyleSheetHelpers";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useNavigation } from "expo-router";
import React, { useState } from "react";
import TabAlbuns from "./tab_albuns";
import TabArtistas from "./tab_artistas";
import TabBusca from "./tab_busca";
import TabPlaylists from "./tab_playlists";

const Tab = createMaterialTopTabNavigator();

export default function MaterialTopTab() {
    const navigation = useNavigation();
    const { temaAtivo } = useAppContext();

    const [temFontes, setTemFontes] = useState<boolean>(false);
    const [termoBusca, setTermoBusca] = useState<string>("");

    const onChangeTextBuscaHandler = (event: any) => {
        setTermoBusca(event.nativeEvent.text);
    };

    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerSearchBarOptions: {
                textColor: parseTokenParaString(temaAtivo, "nav.header.titulo"),
                onChangeText: onChangeTextBuscaHandler,
            },
        });
    }, [navigation, temaAtivo]);

    const options = {
        tabBarStyle: {
            backgroundColor: parseTokenParaString(temaAtivo, "nav.background"),
        },
        tabBarLabelStyle: {
            ...Tipografias.texto14,
        },
        tabBarIndicatorStyle: {
            backgroundColor: parseTokenParaString(temaAtivo, "nav.header.titulo"),
        },
        tabBarActiveTintColor: parseTokenParaString(temaAtivo, "nav.header.titulo"),
    };
    return (
        <Tab.Navigator screenOptions={options}>
            <Tab.Screen name="Playlists" component={TabPlaylists} />
            <Tab.Screen name="Albuns" component={TabAlbuns} />
            <Tab.Screen name="Artistas" component={TabArtistas} />
            {termoBusca ? <Tab.Screen name="Busca" component={TabBusca} /> : null}
        </Tab.Navigator>
    );
}
