import { TextInput } from 'react-native';

export default function CustomInput(props: any) {

  let variantStyle = {};

  if (props.variant === 'primary') {

    variantStyle = {
      borderColor: '#0A5AA1',
      borderWidth: 2,
      backgroundColor: 'white',
    };

  }

  else if (props.variant === 'secondary') {

    variantStyle = {
      borderColor: 'gray',
      borderWidth: 2,
      backgroundColor: '#f2f2f2',
    };

  }

  return (

    <TextInput
      placeholder={props.placeholder}
      value={props.value}
      onChangeText={props.onChange}
      secureTextEntry={props.secureTextEntry}

      style={{
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,

        ...variantStyle
      }}
    />

  );
}