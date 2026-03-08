import { View, Text } from "react-native";

export default function About() {
    return (
    <View
    style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    }}
    >
    <Text style={{ fontSize: 24 }}>Acerca de esta app</Text>
    
    <Text style={{ marginTop: 20, fontSize: 16 }}>
        Clima App
    </Text>

    <Text style={{ marginTop: 20, textAlign: 'center', fontSize: 16}}>
        Aplicación desarrollada con React Native para consultar el clima.
    </Text>

    <Text style={{ marginTop: 10, fontSize: 16 }}>
        Datos obtenidos de:{"\n"} OpenWeather API {"\n"}Repositorio: GitHub.
    </Text>

    </View>
    );
}