import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

// The gallery and the camera return a temporary file. Copy it into the app's own
// folder and return the new address, so that the system does not delete it.
export function keepPhoto(temporaryUri: string): string {
  if (Platform.OS === 'web') return temporaryUri; // no app folder in a browser

  const source = new File(temporaryUri);
  const copy = new File(Paths.document, `photo-${Date.now()}${source.extension}`);
  source.copySync(copy);
  return copy.uri;
}
