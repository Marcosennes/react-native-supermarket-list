import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text, StatusBar, Switch } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import CheckBox from "@react-native-community/checkbox";

const DATA = [
  { id: '1', title: 'Leite' },
  { id: '2', title: 'Açúcar' },
  { id: '3', title: 'Café' },
  { id: '4', title: 'Feijão' },
];

const [isEnabled, setIsEnabled] = useState(false);
const toggleSwitch = () => setIsEnabled(previous => !previous);

type ItemProps = {
  title: string;
  isChecked: boolean;
  onToggle: () => void;
};

const Item = ({ title, isChecked, onToggle }: ItemProps) => (
  <View style={styles.item}>
    <Switch value={isEnabled} onValueChange={toggleSwitch} />
    <Text style={styles.title}>{title}</Text>
  </View>
);

const App = () => {
  // Estado que controla todos os checkboxes
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});

  const toggleItem = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SafeAreaProvider style={styles.background}>
      <Text>Lista de Compras</Text>
      <SafeAreaView style={styles.container}>
        <FlatList
          data={DATA}
          renderItem={({ item }) => (
            <Item
              title={item.title}
              isChecked={!!checkedItems[item.id]}
              onToggle={() => toggleItem(item.id)}
            />
          )}
          keyExtractor={item => item.id}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: '#F7F4EA',
    padding: 10,
    marginVertical: 2,
    marginHorizontal: 16,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    marginLeft: 10,
    color: "#000000",
  },
  background: {
    backgroundColor:"#A8BBA3"
  },
});

export default App;
