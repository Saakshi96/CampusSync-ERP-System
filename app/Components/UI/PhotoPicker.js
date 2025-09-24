import * as ImagePicker from "expo-image-picker";
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const PhotoPicker = ({ value, onChange }) => {
  const handlePickImage = async () => {
    if (Platform.OS === "web") {

      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const url = URL.createObjectURL(file);
          onChange(url);
        }
      };
      input.click();
    } else {
  
      const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!granted) {
        alert("Permission required to access media library!");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 4],
        quality: 0.8,
      });

      if (!result.canceled) {
        onChange(result.assets[0].uri);
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔹 Preview / Placeholder Area */}
      <View style={styles.imageContainer}>
        {value ? (
          <Image source={{ uri: value }} style={styles.previewImage} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>🖼️</Text>
            <Text style={styles.placeholderText}>No photo selected</Text>
          </View>
        )}
      </View>

      {/* 🔹 Upload Button */}
      <TouchableOpacity style={styles.uploadButton} onPress={handlePickImage}>
        <Text style={styles.uploadButtonText}>Select Photo</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center', 
    marginVertical: 20,
  },
  imageContainer: {
    width: 150, 
    height: 150,
    borderRadius: 75,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB', 
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    fontSize: 48,
    color: '#9CA3AF',
  },
  placeholderText: {
    textAlign: "center",
    color: "#6B7280", 
    marginTop: 5,
    fontSize: 14,
  },
  uploadButton: {
    backgroundColor: "#2563EB", 
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#1D4ED8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
    width: '70%',
    maxWidth:300

  },
  uploadButtonText: {
    color: "#fff", 
    fontWeight: "700",
    fontSize: 16,
  },
});

export default PhotoPicker;