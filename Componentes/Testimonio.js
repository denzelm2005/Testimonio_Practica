import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'


function Testimonio(props) {
  return (
    <View>
      <View style={styles.nombreContainer}>
        <Text style={styles.nombre}>{props.nombre}</Text>
        <Text style={styles.pais}> en {props.pais}</Text>
      </View>
      <Text style={styles.cargo}>{props.cargo}</Text>
      <Text style={styles.empresa}>{props.empresa}</Text>
      <Text style={styles.testimonio}>{props.testimonio}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  nombreContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  pais: {
    fontSize: 18,
    color: '#696c6eff',
  },
  cargo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#374151',
  },
  empresa: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  testimonio: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4B5563',
    fontStyle: 'italic',
  },
})

export default Testimonio