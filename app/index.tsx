import GradientText from "@/components/GradientText";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <ImageBackground source={require("@/assets/images/imagem jogo 2.jpg")}

      resizeMode="cover"
      style={styles.background}
    >

      <SafeAreaView style={styles.screen}>
        <GradientText 
        colors={["rgb(37, 218, 231)", "rgb(158, 210, 240) "]} 
        style={styles.title}
        start={[0,0]}
        end={[1,1]}
        >
          Flappy Bird
          </GradientText>

        <Link href="/play" asChild>
          <TouchableOpacity style={styles.button}>
            <LinearGradient
              colors={["rgb(167, 13, 167)", "rgb(175, 229, 231) "]}
              style={styles.buttonGradient}
            >

              <Text style={styles.buttonText}>Jogar</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Link>

        <Image source={require("@/assets/images/bird.png")} style={styles.bird}/>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    width: "100%",
    height: "100%",
  },
  screen: {
    width: "100%",
    height: "100%",
    alignItems: "center",
  },
  title: {
    fontSize: 50,
    fontWeight: "bold",
    color: "white",
    marginTop: 30,
    fontFamily: "Carter",
    textShadowColor: "hsla(310, 75%, 2%, 0.50)",
    textShadowOffset: {
      width: 3,
      height: 3,
    },
    textShadowRadius: 0,
  },

  button: {
    backgroundColor: "purple",
    borderRadius: 100,
    position: "absolute",
    top: "50%",
    transform: [{ translateY: "-50%" }],
  },

  buttonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: "100%",
    height: "100%",
    borderRadius: 100,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontFamily: "Changa One",
  },

  bird:{
    width: 70,
    height: 48,
    position:"absolute",
    top: "35%",
    left:"35%",
    transform: [{rotate: "-20deg"}]
  },
});
