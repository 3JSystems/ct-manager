// capacitor-email-composer still references proguard-android.txt, which current Android Gradle Plugin rejects.
const fs = require('fs');
const f = 'node_modules/capacitor-email-composer/android/build.gradle';
if (fs.existsSync(f)) {
  const s = fs.readFileSync(f, 'utf8');
  fs.writeFileSync(f, s.replace(/proguard-android\.txt/g, 'proguard-android-optimize.txt'));
}
