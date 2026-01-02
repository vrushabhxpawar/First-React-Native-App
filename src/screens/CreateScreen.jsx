import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  Text,
  FlatList,
} from 'react-native';
import React, { useState } from 'react';

const CreateScreen = ({ itemsData, setItemsData }) => {
  const [name, setName] = useState('');
  const [stock, setStock] = useState('');
  const[edit, setEdit] = useState(false);
  const[editItemId, setEditItemId] = useState(null);

  const newItem = {
    id: Date.now(),
    name: name,
    stock: stock,
  };

  const handleAddItem = () => {
    setItemsData([...itemsData, newItem]);
    setName('');
    setStock('');
    setEdit(false)
  };

  const handleEdit = (item) => {
    setEdit(true)
    setName(item.name)
    setEditItemId(item.id)
  }

  const updateItem = () => {
    setItemsData(itemsData.map((item) => (
      item.id ===  editItemId ? {...item, name, stock} : item
    )))
    setName('')
    setStock('')
  }

  const handleDelete = (id) => {
    setItemsData(itemsData.filter((item) => item.id !== id))
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name"
        placeholderTextColor={'#999'}
        style={styles.input}
        value={name}
        onChangeText={item => setName(item)}
      />

      <TextInput
        placeholder="Enter an item stock"
        placeholderTextColor={'#999'}
        style={styles.input}
        value={stock}
        onChangeText={item => setStock(item)}
      />

      <Pressable style={styles.btn} onPress={() => edit ? updateItem() : handleAddItem()}>
        <Text style={styles.btnText}>{edit === true ? "EDIT ITEM" : "Add Item"}</Text>
      </Pressable>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          marginTop: 15,
        }}
      >
        <Text style={styles.heading}>ALL ITEMS</Text>
      </View>
      <FlatList
        data={itemsData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemContainer,
              { backgroundColor: item.stock < 5 ? '#FFCCCC' : '#D7F6BFFF' },
            ]}
          >
            <View>
              <Text style={styles.itemText}>{item.name}</Text>
              <Text style={styles.itemText}>
                {item.stock} {item.unit}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 30 }}>
              <Pressable onPress={() => handleEdit(item)}>
                <Text style={styles.editBtn}>Edit</Text>
              </Pressable>
              <Pressable onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteBtn}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
        contentContainerStyle={{ gap: 10 }}
      />
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: '4%',
    gap: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: 'D7F6BFFF',
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 7,
  },
  btn: {
    backgroundColor: '#CABFEEFF',
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    fontSize: 16,
    FontWeight: 500,
  },
  heading: {
    color: 'green',
    fontSize: 18,
    fontWeight: 500,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    border: 0.5,
    borderRadius: 1,
  },
  itemText: {
    color: 'black',
    fontSize: 15,
    fontWeight: 300,
  },
  editBtn: {
    color: 'red',
    fontSize: 15,
    fontWeight: 300,
  },
  deleteBtn: {
    color: 'gray',
    fontSize: 15,
    fontWeight: 300,
  },
});
