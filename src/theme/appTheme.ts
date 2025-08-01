import { Button, StyleSheet } from "react-native";

//genstion de estilos
export const styles = StyleSheet.create({
    containerLogin: {
        flex: 1,
        marginHorizontal: 30,
        marginVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerUsuario: {
        flex: 1,
        marginHorizontal: 30,
        marginVertical: 10,
    },
    title: {
        fontSize: 30,
        marginBottom: 10,
        textAlign: 'center'
    },
    textoSpam: {
        fontSize: 22,
        paddingTop: 2,
        textAlign: 'center'
    },
    spam: {
        fontSize: 20,
        paddingTop: 5,
        paddingBottom: 5,
        fontWeight: "bold",
        textAlign: 'center',
        color: 'red'
    },
    input: {
        height: 50,                   // Altura un poco mayor para mejor usabilidad
        width: '100%',                // Ocupa todo el ancho disponible del contenedor padre
        marginVertical: 8,            // Margen vertical para separación entre inputs
        borderWidth: 1,               // Borde más delgado (2px puede verse muy grueso)
        borderColor: '#000000ff',       // Color del borde (importante definirlo)
        paddingHorizontal: 15,        // Padding horizontal más generoso
        borderRadius: 8,              // Bordes más redondeados
        fontSize: 16,                 // Tamaño de fuente legible
        backgroundColor: '#ffffff',   // Fondo blanco (opcional, pero recomendado)
    },
    botonEstilo: {
        backgroundColor: 'black',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginTop: 10,
        alignSelf: 'center',
    },
    textoBotonEstilo: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    }
})