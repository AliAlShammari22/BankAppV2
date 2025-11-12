import { Alert } from "react-native";

export function showErrorAlert(message: string, title = "Something went wrong") {
  const text = typeof message === "string" && message.trim().length > 0 ? message : "Please try again.";
  Alert.alert(title, text, [{ text: "OK" }], { cancelable: true });
}


