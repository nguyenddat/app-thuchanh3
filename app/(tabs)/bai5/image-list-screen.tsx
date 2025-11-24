import React, { useEffect, useRef, useState } from "react";
import {
    Dimensions,
    FlatList,
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { IMAGES } from "./image-data";

const { width, height } = Dimensions.get("window");
const NUM_COLUMNS = 3;
const SPACING = 2; // Khoảng cách giữa các ảnh
const ITEM_SIZE = (width - (NUM_COLUMNS + 1) * SPACING) / NUM_COLUMNS;

interface ImageItem {
  id: string;
  url: string;
}

interface FullScreenImageModalProps {
  visible: boolean;
  initialIndex: number;
  data: ImageItem[];
  onClose: () => void;
}

// Thành phần Modal full-screen để xem ảnh
const FullScreenImageModal: React.FC<FullScreenImageModalProps> = ({ visible, initialIndex, data, onClose }) => {
  const flatListRef = useRef<FlatList<ImageItem>>(null);

  // Cuộn đến ảnh được chọn khi modal mở
  useEffect(() => {
    if (visible && flatListRef.current) {
      // Dùng setTimeout để đảm bảo FlatList đã render xong trước khi cuộn
      const timer = setTimeout(() => {
        flatListRef.current?.scrollToIndex({ index: initialIndex, animated: false });
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [visible, initialIndex]);

  const renderModalItem = ({ item }: { item: ImageItem }) => (
    <View style={styles.modalItem}>
      <Image
        source={{ uri: item.url }}
        style={styles.fullImage}
        resizeMode="contain" // Đảm bảo ảnh hiển thị toàn bộ trong viewport
      />
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent={false}
      animationType="fade"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer}>
        {/* Nút đóng modal */}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>X</Text>
        </TouchableOpacity>

        {/* FlatList cho phép vuốt ngang để đổi ảnh */}
        <FlatList
          ref={flatListRef}
          data={data}
          keyExtractor={(item: ImageItem) => item.id}
          renderItem={renderModalItem}
          horizontal
          pagingEnabled // Quan trọng: Cho phép cuộn từng trang (từng ảnh)
          showsHorizontalScrollIndicator={false}
          getItemLayout={(data, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
        />
      </SafeAreaView>
    </Modal>
  );
};

// Thành phần Chính (Grid Ảnh)
const ImageGalleryApp = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Xử lý khi người dùng nhấn vào ảnh
  const handleImagePress = (index: number) => {
    setSelectedIndex(index);
    setModalVisible(true);
  };

  const renderGridItem = ({ item, index }: { item: ImageItem; index: number }) => (
    <TouchableOpacity
      style={[
        styles.gridItem,
        // Thêm lề trái cho cột đầu tiên, và lề phải/dưới cho tất cả các cột
        {
          marginLeft: index % NUM_COLUMNS === 0 ? SPACING : 0,
          marginRight: SPACING,
          marginBottom: SPACING,
        },
      ]}
      onPress={() => handleImagePress(index)}
    >
      <Image source={{ uri: item.url }} style={styles.thumbnail} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Ứng Dụng Xem Ảnh</Text>

      {/* Grid 3 cột */}
      <FlatList
        data={IMAGES}
        keyExtractor={(item: ImageItem) => item.id}
        renderItem={renderGridItem}
        numColumns={NUM_COLUMNS} // Quan trọng: Số cột
        contentContainerStyle={styles.flatListContent}
      />

      {/* Modal full-screen */}
      <FullScreenImageModal
        visible={modalVisible}
        initialIndex={selectedIndex}
        data={IMAGES}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  flatListContent: {
    paddingHorizontal: SPACING, // Đảm bảo lề trái của cả list
  },
  // Kích thước của từng ô trong grid
  gridItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
  },
  thumbnail: {
    flex: 1,
  },
  // --- Modal Styles ---
  modalContainer: {
    flex: 1,
    backgroundColor: "black",
  },
  modalItem: {
    width: width, // Mỗi item chiếm toàn bộ chiều rộng màn hình
    height: height,
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
  closeButton: {
    position: "absolute",
    top: 50, // Điều chỉnh để nằm trong safe area
    right: 20,
    zIndex: 10, // Đảm bảo nút nằm trên FlatList
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 10,
  },
  closeButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default ImageGalleryApp;