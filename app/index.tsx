import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { Text, View } from "react-native";

export default function IndexScreen() {
    const { temaAtivo } = useAppContext();
    return (
        <View>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <Text>Index</Text>
        </View>
    );
}
