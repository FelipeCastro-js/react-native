// +html.tsx
import React from "react";
import { StatusBar } from "react-native";
// eslint-disable-next-line import/no-named-as-default
import styled from "styled-components/native";

const Container = styled.SafeAreaView`
  flex: 1;
  background-color: #ffffff;
`;

const Content = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #333333;
`;

const App: React.FC = () => (
  <Container>
    <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
    <Content>
      <Title>¡Hola, React Native con styled-components! 🚀</Title>
    </Content>
  </Container>
);

export default App;
