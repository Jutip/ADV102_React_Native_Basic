import { useState } from "react";
import { Text, Button, ScrollView, Modal, Alert, Pressable, View} from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import  SearchBar  from "../components/SearchBar";


const Index = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
      }}
    >
      <Image
        source={require("../assets/images/Honey.png")}
        style={{ width: 100, height: 100 }}
      />
      <Text
      style={{
        fontSize: 24,
        fontWeight: "bold",
      }}
      >Welcome to the Home Screen</Text>
      <SearchBar />
      <Button title="Orders" onPress={() => router.push("/orders")}/>

      <Modal 
      animationType="fade" 
      transparent={true} 
      visible={modalVisible} 
      onRequestClose={() => {Alert.alert("Modal has been closed.");
      setModalVisible(!modalVisible);
      }}>
      <Pressable style={{flex: 1, justifyContent: "center", alignItems: "center"}} onPress={() => setModalVisible(!modalVisible)}>
        <View style={{backgroundColor: "white", padding: 20, borderRadius: 10, alignItems: "center"}}>
          <Text style={{fontSize: 18, fontWeight: "bold"}}>This is a Modal!</Text>
          <Text>Click anywhere to close.</Text>
        </View>
      </Pressable>
      </Modal>
      <Button title="Show Modal" onPress={() => setModalVisible(!modalVisible)}/>

    </ScrollView>
  );
}

export default Index;
