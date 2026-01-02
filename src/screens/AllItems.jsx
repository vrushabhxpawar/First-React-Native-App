import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';

const AllItems = ({ itemsData }) => {
  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.heading}>Items</Text>
        <Text style={styles.heading}>Stock</Text>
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
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.itemText}>
              {item.stock} {item.unit}
            </Text>
          </View>
        )}
        contentContainerStyle = {{gap : 10}}
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    margin: 10,
  },
  heading: {
    color: 'green',
    fontSize: 18,
    fontWeight: 500,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 8,
    border : 0.5,
    borderRadius : 1
  },
  itemText: {
    color: 'black',
    fontSize: 15,
    fontWeight: 300,
  },
});
