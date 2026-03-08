import { useEffect, useState } from "react";
import { Text, View, Image, Switch } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { useFonts, Montserrat_400Regular, Montserrat_700Bold } from "@expo-google-fonts/montserrat";
import { Feather } from "@expo/vector-icons";

export default function HomeScreen() {

  const [weather, setWeather] = useState<any>(null);

  const API_KEY = "21b772f9974095874fd6ed3eb48e3610";

  const getWeather = async () => {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Mexico City&appid=${API_KEY}&units=metric&lang=es`
    );

    const data = await response.json();
    setWeather(data);
  };

  const [darkMode, setDarkMode] = useState(false);
  

  useEffect(() => {
    getWeather();
  }, []);

  const backgroundColors = darkMode
  ? (["#141E30", "#243B55"] as const)
  : (["#56CCF2", "#2F80ED"] as const);

  const [fontsLoaded] = useFonts({
  Montserrat_400Regular,
  Montserrat_700Bold,
});

if (!fontsLoaded) {
  return null;
}

  return (
  <LinearGradient
    colors={backgroundColors}
    style={{
      flex: 1,
      alignItems: "center",
      justifyContent: "flex-start",
      paddingTop: 120,
    }}
  >
    <Text
      style={{
        fontSize: 34,
        color: "white",
        marginBottom: 40,
        fontWeight: "bold",
        fontFamily: "Montserrat_700Bold"
      }}
    >
      Clima App
    </Text>

    {weather && (
      <View
        style={{
          borderWidth: 2,
          borderColor: "white",
          borderRadius: 20,
          padding: 40,
          alignItems: "center",
          width: 260,
          backgroundColor: "rgba(255,255,255,0.25)",
        }}
      >
        {darkMode ? (
          <Feather name="moon" size={100} color="white" />
          ) : (
          <Feather name="sun" size={100} color="white" />
          )}

        <Text
          style={{
            fontSize: 60,
            fontWeight: "bold",
            color: "white",
          }}
        >
          {Math.round(weather.main.temp)}°
        </Text>

        <Text
          style={{
            fontSize: 20,
            color: "white",
            marginTop: 10,
          }}
        >
          Ciudad de México
        </Text>

        <Text
          style={{
            fontSize: 18,
            color: "white",
            marginTop: 5,
          }}
        >
          {weather.weather[0].description}
        </Text>
      </View>
    )}

    <View style={{ marginTop: 40, width: 220 }}>
      <View
        style={{
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
          marginBottom: 15,
          borderWidth: 2,
          borderColor: "#F2F2F2",
        }}
      >
        <Text
          style={{
            color: "white",
            fontFamily: "Montserrat_400Regular",
            fontSize: 16
          }}
          onPress={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Modo claro" : "Modo oscuro"}
        </Text>
      </View>

      <Link
        href="/about"
        style={{
          padding: 14,
          borderRadius: 10,
          textAlign: "center",
          color: "white",
          borderWidth: 2,
          borderColor: "#F2F2F2",
          fontFamily: "Montserrat_400Regular",
          fontSize: 16
        }}
      >
        Acerca de esta app
      </Link>
    </View>
  </LinearGradient>
);
}