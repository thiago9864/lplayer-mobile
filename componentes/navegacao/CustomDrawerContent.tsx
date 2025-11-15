import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { Image, StyleSheet } from "react-native";
import ThemedView from "../basicos/ThemedView";

export function CustomDrawerContent(props: DrawerContentComponentProps) {
    return (
        <DrawerContentScrollView {...props}>
            {/* O card do topo do menu */}
            <ThemedView style={styles.container}>
                <Image source={require("@/assets/images/logo.png")} style={styles.logo} />
            </ThemedView>
            {/* Demais itens do menu */}
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "nav.drawer.fundo",
        height: 144,
        width: "100%",
        justifyContent: "flex-start",
        padding: 0,
        borderRadius: 16,
        marginBottom: 16,
    },
    logo: {
        alignSelf: "flex-start",
        width: 62,
        height: 62,
        marginLeft: 16,
        marginTop: 20,
    },
});
