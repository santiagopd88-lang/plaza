import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen 
        name="index" 
        options={{ headerShown: false }} 
      />
      <Tabs.Screen 
        name="Ingresar" 
        options={{ headerShown: false }} 
      />
      <Tabs.Screen 
        name="Home" 
        options={{ headerShown: false }} 
      />
      <Tabs.Screen 
        name="grupos" 
        options={{ headerShown: false }} 
      />
    </Tabs>
  );
}