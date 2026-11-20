/**
 * @format
 */

import {AppRegistry, LogBox} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';
import 'react-native-get-random-values';

// Development builds lose Metro when the device goes offline (airplane mode of the
// end-to-end tests, B27): the warning stays in the console, not over the screen
LogBox.ignoreLogs(['Cannot connect to Metro']);

AppRegistry.registerComponent(appName, () => App);
