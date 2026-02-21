import { Text, View, StyleSheet,FlatList, TouchableOpacity  } from "react-native";

const DATA = [
  {
    id: "1",
    title: "Honey Garlic Chicken",
    },
    {
    id: "2",
    title: "Baklava",
    },
    {
    id: "3",
    title: "Medium Steak",
    },
];

type ItemProps = {title: string};

const Item = ({title}: ItemProps) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

const orders = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold"}}>Welcome to Orders Screen</Text>
      <Text>The choice is yours.</Text>
      <FlatList
        data={DATA}
        renderItem={({ item }) => (
            <Text style={styles.item}>{item.title}</Text>
        )}
        keyExtractor={(item) => item.id}
        />
        <TouchableOpacity style={{marginTop: 5, backgroundColor: "#cabd00", padding: 10, borderRadius: 5}}>
          <Text style={{color: "white", fontWeight: "bold"}}>Place Order</Text>
        </TouchableOpacity>
        
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  item: {
    backgroundColor: '#e1e449',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 25,
  },
});

export default orders;
