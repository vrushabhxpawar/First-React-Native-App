import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AllItems from './AllItems.jsx';
import CreateScreen from './CreateScreen.jsx';
import { data } from '../constants/Dummydata.js';

const HomeScreen = () => {
  const [view, setView] = useState(0);
  const[ itemsData, setItemsData ] = useState(data);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.title}>Dashboard</Text>

        <View style={styles.buttonContainer}>
          <Pressable
            style={[
              styles.button,
              view === 0 ? { backgroundColor: 'green' } : null,
            ]}
            onPress={() => setView(0)}
          >
            <Text
              style={[styles.btnText, view === 0 ? { color: 'white' } : null]}
            >
              All Items
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.button,
              view === 1 ? { backgroundColor: 'green' } : null,
            ]}
            onPress={() => setView(1)}
          >
            <Text
              style={[styles.btnText, view === 1 ? { color: 'white' } : null]}
            >
              Low Stock
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.button,
              view === 2 ? { backgroundColor: 'green' } : null,
            ]}
            onPress={() => setView(2)}
          >
            <Text
              style={[styles.btnText, view === 2 ? { color: 'white' } : null]}
            >
              Create
            </Text>
          </Pressable>
        </View>

        {view === 0 && <AllItems itemsData={itemsData} />}
        {view === 1 && <AllItems itemsData={itemsData.filter((item) => item.stock < 5)}/>}
        {view === 2 && <CreateScreen itemsData={itemsData} setItemsData={setItemsData}/>}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    color: 'black',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  button: {
    paddingVertical: 3.5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderWidth: 0.8,
    borderColor: 'green',
    marginRight: 10,
  },
  btnText: {
    color: 'green',
    fontSize: 14,
  },
});
