import Student from "@/app/(tabs)/bai1/types";
import { MaterialIcons } from '@expo/vector-icons'; // sử dụng icon làm avatar mock
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface StudentItemProps {
  student: Student;
  onPress: (name: string) => void;
}

const StudentItem: React.FC<StudentItemProps> = ({ student, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(student.name)}
      activeOpacity={0.8}
    >
      {/* Avatar mock */}
      <View style={styles.avatar}>
        <MaterialIcons name="person" size={32} color="#fff" />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.detail}>Tuổi: {student.age}</Text>
        <Text style={styles.detail}>Lớp: {student.class}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    flex: 1,
    margin: 8,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#4a90e2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  info: {
    flex: 1,
    flexDirection: "column",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  detail: {
    fontSize: 14,
    color: "#666",
  },
});

export default StudentItem;