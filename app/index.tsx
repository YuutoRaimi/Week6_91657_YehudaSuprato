import { useState } from "react";
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface CustomProps {
  input: string;
  onChange: (value: string) => void;
}

const CustomTextInput = ({ input, onChange }: CustomProps) => {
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

const CustomNIMInput = ({ input, onChange }: CustomProps) => {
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

export default function Index() {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");

  const handleChangeNim = (value: string) => {
    setNim(value);
  };

  const handleChangeMyName = (value: string) => {
    setName(value);
  };

  return (
    <KeyboardAvoidingView behavior="position" style={styles.container}>
      <Text style={styles.text}>
        {name} - {nim}
      </Text>
      <CustomTextInput input={name} onChange={handleChangeMyName} />
      <CustomNIMInput input={nim} onChange={handleChangeNim} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#000000",
  },
});
