import { View, TextInput, KeyboardAvoidingView, Platform } from "react-native";

const SearchBar = () => {
  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" || "android" ? "padding" : "height"}>
    <View style={{ padding: 10 }}>
      <TextInput
        placeholder="Search..."
        style={{
          borderWidth: 1,
          borderColor: "gray",
          borderRadius: 5,
          padding: 10,
        }}
      />
    </View>
    </KeyboardAvoidingView>
  );
};

export default SearchBar;