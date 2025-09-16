import { View,Button,TextInput, StyleSheet, Modal, Image } from "react-native"
import { useState } from 'react';

function GoalInput(props) {
    const [enteredGoalText, setEnteredGoalText] = useState('')
    function goalInputHandler (enteredText) {
      
      setEnteredGoalText(enteredText)
    }

    //se realiza la misma funcion de addGoalHandler se pasan los datos de enteredGoalText
    function addGoalHandler(){
        props.onAddGoal(enteredGoalText)
        setEnteredGoalText('')
    }
//value lo que hace es reset en el value del input asi no queda con lo anterior ya cargado
    return(
        <Modal visible={props.visible} animationType="slide">
              <View style={styles.inputContainer}>
                <Image 
                style={styles.image} 
                source ={require('../assets/images/icon.png')} 
                />
            <TextInput 
            style={styles.textInput}  
            placeholder='Your choose goal!' 
            onChangeText={goalInputHandler}
            value={enteredGoalText}
            />    
            <View style={styles.buttonContainer}>
            <View style={styles.button}>
                <Button 
            title="Cancel" 
            onPress={props.onCancel} 
            color='#f31282'
            />
             </View>
             <View style={styles.button}>
            <Button 
            title='Add goals' 
            onPress={addGoalHandler} 
            color='#9e67e7ff'
            />
             </View>
             
            </View>


              </View>
        </Modal>
          
        
    )
}

export default GoalInput

const styles = StyleSheet.create({
    inputContainer: {
    flex: 1,
    padding:16,
   justifyContent:'center',
    alignItems: 'center',
    paddingBottom : 24,
    backgroundColor: '#311b6b'
    },
    
    textInput: {
      borderWidth:1,
      borderColor: '#e4d0ff',
      backgroundColor:'#e4d0ff',
      color: '#120438',
      width: '100%',
      padding: 16
    },
    buttonContainer: {
        marginTop: '16',
        flexDirection: 'row'
    },
    button:{
        width:'30%',
        marginHorizontal:8
    },
    image:{
        width:100,
        height:100,
        margin:20
    }

})