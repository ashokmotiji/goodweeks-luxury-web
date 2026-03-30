const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const PACKAGE_JSON_PATH = path.join(__dirname, '..', 'package.json');
const VERSION_FILE_PATH = path.join(__dirname, '..', 'VERSION');

function runCommand(command) {
  try {
    console.log(`Executing: ${command}`);
    return execSync(command, { stdio: 'inherit' });
  } catch (error) {
    console.error(`Error executing command: ${command}`);
    process.exit(1);
  }
}

function updateVersions() {
  let newVersion = '';
  
  // Update package.json
  if (fs.existsSync(PACKAGE_JSON_PATH)) {
    const packageJson = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, 'utf8'));
    const oldVersion = packageJson.version;
    const versionParts = oldVersion.split('.');
    
    if (versionParts.length === 3) {
      versionParts[2] = parseInt(versionParts[2]) + 1;
      newVersion = versionParts.join('.');
      packageJson.version = newVersion;
      
      fs.writeFileSync(PACKAGE_JSON_PATH, JSON.stringify(packageJson, null, 2) + '\n');
      console.log(`Updated package.json version from ${oldVersion} to ${newVersion}`);
    } else {
      console.error('Invalid version format in package.json');
    }
  }

  // Update VERSION file if it exists
  if (fs.existsSync(VERSION_FILE_PATH)) {
    fs.writeFileSync(VERSION_FILE_PATH, newVersion + '\n');
    console.log(`Updated VERSION file to ${newVersion}`);
  }

  return newVersion;
}

rl.question('Enter the branch name to push to (e.g., main, production): ', (branch) => {
  if (!branch) {
    console.error('Branch name is required');
    rl.close();
    process.exit(1);
  }

  const newVersion = updateVersions();
  if (!newVersion) {
    console.error('Could not determine new version');
    rl.close();
    process.exit(1);
  }

  try {
    // Stage the version changes
    runCommand(`git add package.json`);
    if (fs.existsSync(VERSION_FILE_PATH)) {
      runCommand(`git add VERSION`);
    }
    
    // Commit the version change
    runCommand(`git commit -m "chore: bump version to ${newVersion}"`);
    
    // Push to the specified branch
    runCommand(`git push origin ${branch}`);
    
    console.log(`Successfully updated version to ${newVersion} and pushed to ${branch}`);
  } catch (error) {
    console.error('Failed to complete operations. Make sure you are logged in and have permissions.');
  } finally {
    rl.close();
  }
});
