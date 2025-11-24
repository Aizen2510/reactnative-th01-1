import React from 'react';
import { Student } from '../../types';
import { FlatList, Text, View, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const STUDENTS: Student[] = [];
for (let i = 1; i <= 20; i++) {
  STUDENTS.push({
    id: `sv${i}`,
    name: `Nguyễn Văn A - ${i}`,
    age: 20 + (i % 3), 
    class: `Kỹ thuật phần mềm - K${i < 10 ? '0' + i : i}`,
  });
}

const StudentList = () => {
  const handlePressItem = (student: Student) => {
    Alert.alert(
      "Thông tin Sinh viên",
      `Tên: ${student.name}\nTuổi: ${student.age}\nLớp: ${student.class}`,
      [{ text: "Đóng", style: "cancel" }]
    );
  };

  const renderStudentItem = ({ item }: { item: Student }) => (
    <TouchableOpacity 
      style={styles.itemContainer} 
      onPress={() => handlePressItem(item)} 
      activeOpacity={0.7} 
    >
      <Text style={styles.nameText}>{item.name}</Text>
      <View style={styles.infoRow}>
        <Text style={styles.infoText}>Tuổi: {item.age}</Text>
        <Text style={styles.infoText}>Lớp: {item.class}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screenContainer}>
      <Text style={styles.header}>Danh Sách 20 Sinh Viên</Text>
      <FlatList
        data={STUDENTS}
        renderItem={renderStudentItem}
        keyExtractor={item => item.id}
        ListFooterComponent={<View style={{ height: 50 }} />} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f0f0f0',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 10,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  itemContainer: {
    backgroundColor: 'white',
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5, 
  },
  nameText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
  }
});

export default StudentList;