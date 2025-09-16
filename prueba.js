import React, { useState } from 'react'
import { Button, FlatList, TextInput, View } from 'react-native'

function prueba() {

    const [hadlerText, setHandlerText] = useState ('')
    const [hadlerButton , setHandlerButton ] = useState ([])

function inputText (todaLaInfo) {
    setHandlerText(todaLaInfo)
}

function buttonText () {


    setHandlerButton ((currentInfo) => [...currentInfo , {id:Date.now().toString(), text:todaLaInfo}])
}

    return (

        <View>
            <View>
            <TextInput onChangeText={inputText} placeholder='aca el texto'/>
            <Button onPress={buttonText}>CLIC HERE</Button>
            </View>
        <View>
        <FlatList
        //dos caracteristicas
        //la data
        data={todaData}
        //lo que renderiza
        renderItem={(itemData) => {
            //se pasa los index de los itemdatapara renderizar
            itemData.index
            //aca el return seria la data a renderizar en este caso itemData. item que es func de react, .text que seria donde lo llamamos arriba en la func
            return(
                <View>
                    <Text>{itemData.item.text}</Text>
                </View>
            )
        }}
        //itemData = todaData
        //con keyExtrator podemos obtener el id y mandarlo por props a otras cosas 
        keyExtractor={(item, data=>{
            return item.id
        })}
        >

        </FlatList>

        </View>
        
        </View>

       
        
    )
}

export default prueba