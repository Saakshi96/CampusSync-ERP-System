import { Text, View } from "react-native";
import MainLayout from "../Components/Layouts/MainLayout";

const dashboard = () => {
  return (
    <MainLayout title="Dashboard" loading={false} status={null}>
      <View>
        <Text>dashboard</Text>
      </View>
    </MainLayout>
  );
};

export default dashboard;
