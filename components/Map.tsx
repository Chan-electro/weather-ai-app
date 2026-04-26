import React from 'react';
import MapView, { UrlTile, Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { Colors } from '../constants/theme';

type Props = {
  region: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number };
  coords: { latitude: number; longitude: number } | null;
  url: string;
  setMapError: (val: boolean) => void;
};

export default function Map({ region, coords, url, setMapError }: Props) {
  return (
    <MapView
      style={{ flex: 1 }}
      provider={PROVIDER_DEFAULT}
      initialRegion={region}
      mapType="standard"
      onMapReady={() => setMapError(false)}
    >
      {coords && (
        <Marker
          coordinate={{ latitude: coords.latitude, longitude: coords.longitude }}
          title="Your Location"
          pinColor={Colors.accent.blue}
        />
      )}
      <UrlTile
        urlTemplate={url}
        maximumZ={8}
        opacity={0.6}
        shouldReplaceMapContent={false}
      />
    </MapView>
  );
}
