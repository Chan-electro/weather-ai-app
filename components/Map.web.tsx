import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

export default function Map({ setMapError, url }: any) {
  React.useEffect(() => {
    setMapError(true);
  }, []);
  
  return null;
}
