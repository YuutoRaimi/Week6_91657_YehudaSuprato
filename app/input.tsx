import {
    Text,
    TextInput,
    View
} from "react-native";

interface CustomProps {
  input: string;
  onChange: (value: string) => void;
}

export const CustomTextInput = ({ input, onChange }: CustomProps) => {
  console.log(input);

  return (
    <View>
      <Text>Name</Text>
      <TextInput
        placeholder="Input your name"
        placeholderTextColor="black"
        style={{
          borderColor: "black",
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
        }}
        onChangeText={onChange}
      />
    </View>
  );
};

export const CustomNIMInput = ({ input, onChange }: CustomProps) => {
  console.log(input);

  return (
    <View>
      <Text>NIM</Text>
      <TextInput
        placeholder="Input your NIM/Student ID"
        placeholderTextColor="black"
        style={{
          borderColor: "black",
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
        }}
        onChangeText={onChange}
        keyboardType="numeric"
      />
    </View>
  );
};
