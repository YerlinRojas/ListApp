import React, { useState } from 'react'
import { Button, TextInput, View } from 'react-native'

function prueba2() {
const [input, setInput] = useState('')
const [cursos, setCursos] = useState([])

    function inputHandler (enteredText) {
        setInput(enteredText)
    }
    function addHandler () {
        setCursos((todosCursos)=> [...todosCursos, input])
    }
  return (
    <View>
        <TextInput placeholder='aca escribe' onChangeText={inputHandler}></TextInput>
        <Button onPress={addHandler}/>
    <View>
        {
            cursos.map((val)=> <Text key={val} >{val}</Text>)
        }
    </View>
    </View>
  )
}

export default prueba2