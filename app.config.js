export default {
    expo: {
        name: "LPlayer",
        slug: "lplayer",
        version: "0.1.0",
        orientation: "portrait",
        icon: "./assets/images/icon1024.png",
        scheme: "lplayer",
        userInterfaceStyle: "automatic",
        newArchEnabled: true,
        jsEngine: "hermes",
        ios: {
            supportsTablet: true,
            bundleIdentifier: "com.thiago.almeida.lplayer",
        },
        android: {
            adaptiveIcon: {
                backgroundColor: "#ffffff",
                foregroundImage: "./assets/images/android-icon-foreground.png",
                backgroundImage: "./assets/images/android-icon-background.png",
                monochromeImage: "./assets/images/android-icon-monochrome.png"
            },
            package: "com.thiago.almeida.lplayer",
            permissions: [
                "android.permission.INTERNET",
                "android.permission.READ_EXTERNAL_STORAGE",
                "android.permission.WRITE_EXTERNAL_STORAGE"
            ],
            androidStatusBar: {
                backgroundColor: "#222222"
            },
            edgeToEdgeEnabled: true,
            predictiveBackGestureEnabled: false,
            softwareKeyboardLayoutMode: "resize",
            //googleServicesFile: process.env.GOOGLE_SERVICES_JSON ?? "../google-services.json",
        },
        plugins: [
            "expo-router",
            [
                "expo-splash-screen",
                {
                    image: "./assets/images/splash-icon.png",
                    imageWidth: 200,
                    resizeMode: "contain",
                    backgroundColor: "#ffffff",
                    dark: {
                        "backgroundColor": "#000000"
                    }
                }
            ],
            "expo-secure-store",
            "expo-font",
            "@prisma/react-native"
        ],
        experiments: {
            typedRoutes: true,
            reactCompiler: true
        },
        extra: {
            eas: {
                projectId: "b75ff738-fb0a-4ae9-a37a-b23eb094a512"
            }
        }
    }
}