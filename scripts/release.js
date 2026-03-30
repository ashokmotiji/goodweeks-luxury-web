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

function runCommandSilent(command) {
  try {
    return execSync(command).toString().trim();
  } catch (error) {
    return '';
  }
}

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
      console.log(`\nUpdated package.json version: ${oldVersion} -> ${newVersion}`);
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

function getLocalBranches() {
  const branches = runCommandSilent('git branch').split('\n')
    .map(b => {
      const isCurrent = b.startsWith('* ');
      const name = b.trim().replace('* ', '');
      return { name, isCurrent };
    })
    .filter(b => b.name !== '');
  return branches;
}

async function start() {
  const localBranches = getLocalBranches();
  let selectedBranch = process.argv[2]; // Check if branch passed as argument

  if (!selectedBranch) {
    console.log('\nAvailable Local Branches:');
    localBranches.forEach((branch, index) => {
      console.log(`${index + 1}) ${branch.name}${branch.isCurrent ? ' (current)' : ''}`);
    });
    console.log(`${localBranches.length + 1}) Type a new branch name`);
    
    const answer = await new Promise(resolve => {
      rl.question('\nSelect a branch (number): ', resolve);
    });

    const index = parseInt(answer) - 1;
    if (index >= 0 && index < localBranches.length) {
      selectedBranch = localBranches[index].name;
    } else if (index === localBranches.length) {
      selectedBranch = await new Promise(resolve => {
        rl.question('Enter new branch name: ', resolve);
      });
    } else {
      console.error('Invalid selection');
      process.exit(1);
    }
  }

  if (!selectedBranch) {
    console.error('Branch name is required');
    process.exit(1);
  }

  console.log(`\nTarget branch: ${selectedBranch}`);
  
  const newVersion = updateVersions();
  if (!newVersion) {
    console.error('Could not determine new version');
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
    runCommand(`git push origin ${selectedBranch}`);
    
    console.log(`\n✅ Successfully updated version to ${newVersion} and pushed to ${selectedBranch}\n`);
  } catch (error) {
    console.error('\n❌ Failed to complete operations. Make sure you are logged in and have permissions.');
  } finally {
    rl.close();
  }
}

start();
