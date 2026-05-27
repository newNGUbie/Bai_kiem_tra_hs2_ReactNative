import {  StyleSheet,  Text,  View,  TextInput,  SafeAreaView,  TouchableOpacity} from 'react-native';

import React, { useState } from 'react';

type Props = {
  name:string,
  age:string,
  onHandle:(a:string,b:string)=>void
}

const Child = (props:Props) => {

  const [name2,setName2] = useState("")
  const [age2,setAge2] = useState("")

  return(

    <View style={styles.boxChild}>

      <Text style={styles.title2}>
        Component Con
      </Text>

      <Text style={styles.text}>
        Tên cha: {props.name}
      </Text>

      <Text style={styles.text}>
        Tuổi cha: {props.age}
      </Text>

      <TextInput
        placeholder='nhập tên mới'
        style={styles.input}
        onChangeText={(txt)=>{
          setName2(txt)
        }}
      />

      <TextInput
        placeholder='nhập tuổi mới'
        style={styles.input}
        onChangeText={(txt)=>{
          setAge2(txt)
        }}
      />

      <TouchableOpacity
        style={styles.button2}

        onPress={()=>{
          props.onHandle(name2,age2)
        }}
      >

        <Text style={styles.textButton}>
          gửi dữ liệu
        </Text>

      </TouchableOpacity>

    </View>

  )

}

const HelloState = () => {

  const [name,setName] = useState("")
  const [age,setAge] = useState("")

  const onHandle = (x:string,y:string)=>{
    setName(x)
    setAge(y)
  }

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        Component Cha
      </Text>

      <TextInput
        placeholder='nhập tên'
        value={name}
        style={styles.input}
        onChangeText={(t)=>{
          setName(t)
        }}
      />

      <TextInput
        placeholder='nhập tuổi'
        value={age}
        keyboardType='numeric'
        style={styles.input}
        onChangeText={(t)=>{
          setAge(t)
        }}
      />

      <Child
        name={name}
        age={age}
        onHandle={onHandle}
      />

    </SafeAreaView>

  )

}

export default HelloState

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:'#ffffff'
  },

  title:{
    fontSize:35,
    color:'blue',
    marginBottom:20,
    fontWeight:'bold'
  },

  title2:{
    fontSize:30,
    color:'red',
    marginBottom:10
  },

  input:{
    borderWidth:2,
    borderColor:'black',
    marginTop:10,
    fontSize:25,
    padding:8
  },

  button2:{
    backgroundColor:'gray',
    marginTop:20,
    height:50,
    justifyContent:'center'
  },

  textButton:{
    color:'white',
    textAlign:'center',
    fontSize:22
  },

  boxChild:{
    marginTop:30,
    borderWidth:3,
    borderColor:'orange',
    padding:15,
    backgroundColor:'#fffaa0'
  },

  text:{
    fontSize:24,
    marginTop:5
  }

})