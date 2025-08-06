import { router } from "expo-router";
import styled from "styled-components/native";
export default function Component() {
  return (
    <Container>
      <Title>Convertor</Title>
      <SubTitle>(cm) To (m)</SubTitle>
      <StartButton onPress={() => router.push("/conversor")}>
        <ButtonText>Go</ButtonText>
      </StartButton>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #f7e7ce;
`;

const Title = styled.Text`
  font-size: 50;
  font-weight: bold;
  color: #614e3e;
  margin-bottom: 20;
`;

const SubTitle = styled.Text`
  font-size: 40;
  color: #614e3e;
  margin-bottom: 40;
  font-weight: bold;
`;

const StartButton = styled.TouchableOpacity`
  background-color: #decf93;
  padding: 15px 30px;
  border-radius: 8px;
`;

const ButtonText = styled.Text`
  font-size: 25;
  font-weight: bold;
  color: #614e3e;
`;

const Icon = styled.Image``;
