// app/src/admin/dashboard.js
import { Text, View } from "react-native";
import MainLayout from "../../Components/Layouts/MainLayout";

const dashboard = () => {
  return (
    <MainLayout loading={false} title="Dashboard">
      <View>
        <Text>dashboard</Text>
      </View>
    </MainLayout>
  );
};

export default dashboard;
