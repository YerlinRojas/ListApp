import { StyleSheet, View, Text, Pressable } from "react-native";

function GoalItem(props) {
    return(
    <View style={styles.goalItem}  >
      <Pressable 
      /* con ripple es una sombre que se genera al pressionar */
      android_ripple={{color: '#9e67e7ff'}} 
      onPress={props.onDeleteItem.bind(this, props.id)}
      style={({pressed}) => pressed && styles.pressedItem}
      /* aca el style se utiliza para iphone es igual que android ripple */
      >
           
              <Text style= {styles.goalText}>{props.text}</Text>
           
      </Pressable>
       </View>
    )
}

export default GoalItem

const styles = StyleSheet.create({
 goalItem:{
      margin : 8,
      borderRadius:6,
      backgroundColor: '#5e0acc',
    },
     goalText: {
      padding: 8,
    color: "white",
  },
  pressedItem: {
   backgroundColor: '#5e0cb6ff'
  }
});