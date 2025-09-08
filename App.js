import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import Testimonio from './Componentes/Testimonio';
import logo from './IMAGENES/logo.png';


export default function App() {
  return (
    <>
      <View style={styles.container}>

        <View style={styles.boxNavbar}>
          <Image source={logo} style={styles.logo} />
        </View>

        <Text style={styles.encabezado}>Esto es lo que dicen nuestros alumnos
          sobre FreeCodeCamp:</Text>

        <ScrollView>
          <View style={styles.boxfondocontent}>
            <View style={styles.boxestu1}>
              <Image source={require('./IMAGENES/estu1.png')} style={styles.estudianteImagen} />
            </View>
            <View style={styles.boxestuinfo}>
              <Testimonio
                nombre="Shawn Wang"
                pais="Singapur"
                cargo="Ingeniero de Software"
                empresa="Amazon"
                testimonio="Da miedo cambiar de carrera. Solo gané la confianza de que podía programar trabajando a través de los cientos de horas de lecciones gratuitas en freeCodeCamp. Dentro de un año tuve un trabajo de seis cifras como ingeniero de software."
              />
            </View>
          </View>

          <View style={styles.boxfondocontent}>
            <View style={styles.boxestu1}>
              <Image source={require('./IMAGENES/estu2.png')} style={styles.estudianteImagen} />
            </View>
            <View style={styles.boxestuinfo}>
              <Testimonio
                nombre="Sarah Chima"
                pais="Nigeria"
                cargo="Ingeniera de Software en "
                empresa="ChatDesk"
                testimonio="FreeCodeCamp fue la puerta de entrada a mi carrera como desarrollador de software. El plan de estudios bien estructurado llevó mis conocimientos de programación de un nivel de principiante total a un nivel muy seguro. Era todo lo que necesitaba para conseguir mi primer trabajo de desarrollador en una empresa increíble."
              />
            </View>
          </View>

          <View style={styles.boxfondocontent}>
            <View style={styles.boxestu1}>
              <Image source={require('./IMAGENES/estu3.png')} style={styles.estudianteImagen} />
            </View>
            <View style={styles.boxestuinfo}>
              <Testimonio
                nombre="Emma Bostian "
                pais="Suecia"
                cargo="Ingeniero de Software"
                empresa="Spotify"
                testimonio="Siempre he tenido problemas para aprender JavaScript. He tomado muchos cursos, pero el curso de freeCodeCamp fue el que se quedó. Estudiar JavaScript, así como estructuras de datos y algoritmos en freeCodeCamp me dio las habilidades y la confianza que necesitaba para conseguir el trabajo de mis sueños como ingeniero de software en Spotify."
              />
            </View>
          </View>

        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dbdbd9ff',
    alignItems: 'column',
    justifyContent: 'center',
  },
  boxfondocontent: {
    backgroundColor: '#ffffffff',
    width: "100%",
    flex: 1,
    flexDirection: 'row',
    minHeight: 250,
    margin: 9
  },
  boxNavbar: {
    backgroundColor: '#rgb(28, 28, 51)',
    width: "100%",
    height: "9%",
    alignItems: 'center',
    justifyContent: 'center',
  },
  encabezado: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  logo: {
    width: "60%",
    height: 70,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 10,
  },
  boxestu1: {
    backgroundColor: '#8B5CF6',
    width: "35%",
    height: "100%",
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  estudianteImagen: {
    width: "100%",
    height: "100%",
  },
  boxestuinfo: {
    backgroundColor: '#f2f2f2ff',
    width: "65%",
    height: "100%",
    padding: 20,
    justifyContent: 'flex-start',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },

});
