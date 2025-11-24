import StudentItem from "@/components/bai1/student-item";
import React from "react";
import { Alert, Dimensions, FlatList, Platform, StyleSheet, Text, View } from "react-native";
import { STUDENTS_DATA } from "./student-data";

const numColumns = 3; // số cột của grid
const { width } = Dimensions.get("window");
const CARD_MARGIN = 16;
const CARD_WIDTH = (width - CARD_MARGIN * (numColumns + 1)) / numColumns;

const StudentListScreen: React.FC = () => {
  const handleItemPress = (studentName: string) => {
    const message = `Bạn vừa chọn sinh viên: ${studentName}`;
    if (Platform.OS === 'web') {
      console.log(message);
    } else {
      Alert.alert("Thông báo Sinh viên", message, [{ text: "Đóng" }]);
    }
  };

  const renderItem = ({ item }: any) => (
    <StudentItem student={item} onPress={handleItemPress} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách 20 Sinh viên</Text>
      <FlatList
        data={STUDENTS_DATA}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.flatListContent}
        numColumns={numColumns}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    paddingTop: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  flatListContent: {
    paddingHorizontal: CARD_MARGIN / 2,
    paddingVertical: 12,
  },
});

export default StudentListScreen;