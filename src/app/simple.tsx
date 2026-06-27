import { Image,Text, View } from 'react-native';

export default function Simple() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'purple',
        flexDirection:'column',
        justifyContent:'center',
        alignItems:'center',
        gap:20,
    

      }}
      >
       <Image
  source={{
    uri: 'https://picsum.photos/80'
  }}
  style={{
    width: 150,
    height: 150,
    
  }}
/>
      
      <View
      style={{
        borderRadius:20,
        width:100,
        height:100,
        borderWidth: 4,
        borderColor: 'black',
        backgroundColor:'white',
        justifyContent:'center',
        alignItems:'center',
      }}
     >
      

        <Text style={{fontWeight:'bold'}}>1</Text>
        <Text style={{fontWeight:'bold'}}>Hii</Text>
      </View>

  

     <View
      style={{
        borderRadius:20,
        width:100,
        height:100,
        borderWidth: 4,
        borderColor: 'black',
        backgroundColor:'white',
        justifyContent:'center',
        alignItems:'center',
      }}
     >
        <Text style={{fontWeight:'bold'}}>2</Text>
        <Text style={{fontWeight:'bold'}}>Anmisha</Text>
      </View>

    

     <View
      style={{
        borderRadius:20,
        width:100,
        height:100,
        borderWidth: 4,
        borderColor: 'black',
        backgroundColor:'white',
        justifyContent:'center',
        alignItems:'center',
      }}
     >
        <Text style={{fontWeight:'bold'}}>3</Text>
        <Text style={{fontWeight:'bold'}}>Dash</Text>
      </View>
      

    
    </View>
  );
}