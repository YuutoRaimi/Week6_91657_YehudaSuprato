import { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback
} from "react-native";
import { CustomNIMInput, CustomTextInput } from "./input";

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
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <KeyboardAvoidingView behavior="position" style={styles.container}>
        <Text style={styles.text}>
          {name} - {nim}
        </Text>
        <CustomTextInput input={name} onChange={handleChangeMyName} />
        <CustomNIMInput input={nim} onChange={handleChangeNim} />
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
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
