import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { ActivityIndicator, View } from "react-native";

export default function CarregandoCentralizado() {
    const { temaAtivo } = useAppContext();
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <ActivityIndicator size="small" color={parseToken(temaAtivo, "primaria")} />
        </View>
    );
}
