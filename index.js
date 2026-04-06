//1//
function logPaths() {
  const pathInfo = {
    File: __filename, 
    Dir: __dirname    
  };

  console.log(pathInfo);
}

logPaths();
//2//
const path = require('path');

function getFileName(filePath) {
  return path.basename(filePath);
}

const examplePath1 = "/user/files/report.pdf";
console.log(getFileName(examplePath1));
//3//
function buildFilePath(pathObject) {
  return path.format(pathObject);
}

const myFile = { 
  dir: "/folder", 
  name: "app", 
  ext: ".js" 
};

console.log(buildFilePath(myFile));
//4//
function getExtension(filePath) {
  
  return path.extname(filePath);
}

const examplePath2 = "/docs/readme.md";
console.log(getExtension(examplePath2));
//5//

function getPathDetails(filePath) {
  
  const parsed = path.parse(filePath);
  
  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}

const input = "/home/app/main.js";
console.log(getPathDetails(input)); 

//6//


function checkIsAbsolute(filePath) {
  
  return path.isAbsolute(filePath);
}


console.log(checkIsAbsolute('/home/user/file.txt')); 


//7//

function createPath(...segments) {
  
  return path.join(...segments);
}

console.log(createPath("src", "components", "App.js")); 

//8//

function getAbsolutePath(relativePath) {
  
  return path.resolve(relativePath);
}

console.log(getAbsolutePath('./index.js')); 

//9//

function joinTwoPaths(path1, path2) {
  
  return path.join(path1, path2);
}

const folder = "/folder1";
const file = "folder2/file.txt";

console.log(joinTwoPaths(folder, file)); 

//10//
const fs = require('fs').promises;

async function deleteFile(filePath) {
  try {
    
    await fs.unlink(filePath);
    

    const fileName = path.basename(filePath);
    console.log(`The ${fileName} is deleted.`);
  } catch (error) {
    
    console.error(`Error deleting file: ${error.message}`);
  }
}

deleteFile('./path/to/file.txt');
//11//

function createFolderSync(myFolder) {
  try {
    
    fs.mkdirSync(myFolder);
    return "Success";
  } catch (error) {
    
    if (error.code === 'EXIST') {
      return "Folder already exists";
    }
    return `Error: ${error.message}`;
  }
}

console.log(createFolderSync("my_new_folder"));
//12//
const EventEmitter = require('events');
const myEmitter = new EventEmitter();


myEmitter.on('start', () => {
  console.log("Welcome event triggered!");
});

myEmitter.emit('start');
//13//
const userAuth = new EventEmitter();

userAuth.on('login', (username) => {
 
  console.log(`User logged in: ${username}`);
});

userAuth.emit('login', 'Ahmed');
//14//
const fs = require('fs');

function readFileSyncExample(filePath) {
  try {
    
    const content = fs.readFileSync(filePath, 'utf8');
    
    console.log(`the file content => “${content}”`);
  } catch (error) {
    
    console.error(`Error reading file: ${error.message}`);
  }
}

readFileSyncExample('./notes.txt');
//15//
const fs = require('fs').promises;

async function writeToFile(filePath, content) {
  try {
    
    await fs.writeFile(filePath, content, 'utf8');
    
    console.log(`Successfully wrote to ${filePath}`);
  } catch (error) {
    console.error(`Error writing to file: ${error.message}`);
  }
}

writeToFile("./async.txt", "Async save");
//16//
const fs = require('fs');

function checkDirectoryExists(path) {
  
  const exists = fs.existsSync(path);
  
  console.log(exists);
  return exists;
}

checkDirectoryExists("./notes.txt");
//17//
const os = require('os');

function getSystemInfo() {
  const info = {
    Platform: os.platform(),
    Arch: os.arch()
  };

  return info;
}

console.log(getSystemInfo());