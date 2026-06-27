import { TouchableOpacity, Text } from 'react-native';

export default function CustomButton(props: any) {

  let buttonStyle = {};

  if (props.variant === 'primary') {

    buttonStyle = {
      backgroundColor: '#0A5AA1',
    };

  }

  else if (props.variant === 'secondary') {

    buttonStyle = {
      backgroundColor: 'gray',
    };

  }

  return (

    <TouchableOpacity
      onPress={props.onClick}
      disabled={props.disabled}

      style={{
        padding: 15,
        borderRadius: 30,

        ...buttonStyle
      }}
    >

      <Text
        style={{
          color: 'white',
          textAlign: 'center',
          fontWeight: 'bold',
          fontSize: 16,
        }}
      >
        {props.label}
      </Text>

    </TouchableOpacity>

  );
}