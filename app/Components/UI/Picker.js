import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Picker = ({ selectedValue, onValueChange, options = [] }) => {
  
  const [isExpanded, setIsExpanded] = useState(false);

  const selectedLabel =
    options.find((opt) => opt.value === selectedValue)?.label || "Select";

  const handleSelect = (value) => {
    onValueChange(value);
    setIsExpanded(false);
  };

  return (
    <View style={styles.inlinePickerContainer}>
      <TouchableOpacity
        style={styles.inlinePickerDisplay}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <Text style={styles.inlinePickerText}>{selectedLabel}</Text>
        <Text style={styles.arrowIcon}>{isExpanded ? "▲" : "▼"}</Text>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.optionsContainer}>
          {options.map((item) => (
            <TouchableOpacity
              key={item.value}
              style={styles.inlineOptionItem}
              onPress={() => handleSelect(item.value)}
            >
              <Text
                style={[
                  styles.inlineOptionText,
                  item.value === selectedValue &&
                    styles.selectedInlineOptionText,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

export default Picker;

const styles = StyleSheet.create({
  inlinePickerContainer: {},
  inlinePickerDisplay: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  inlinePickerText: {
    fontSize: 16,
    color: "#374151",
  },
  arrowIcon: {
    fontSize: 14,
    color: "#6B7280",
  },
  optionsContainer: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    marginTop: 4,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  inlineOptionItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  inlineOptionText: {
    fontSize: 16,
    color: "#4B5563",
  },
  selectedInlineOptionText: {
    fontWeight: "bold",
    color: "#1D4ED8",
  },
});
