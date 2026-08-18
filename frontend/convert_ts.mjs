import fs from 'fs';
import path from 'path';
import * as babel from '@babel/core';

const srcDir = 'c:/Users/Dev Soniyata/CreditCardOrigination/frontend/src';

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];
  files.forEach((file) => {
    if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
      arrayOfFiles = getAllFiles(path.join(dirPath, file), arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, file));
    }
  });
  return arrayOfFiles;
}

const files = getAllFiles(srcDir);

for (const file of files) {
  if (file.endsWith('.ts') || file.endsWith('.tsx')) {
    const isTSX = file.endsWith('.tsx');
    const newExt = isTSX ? '.jsx' : '.js';
    const newFile = file.substring(0, file.lastIndexOf('.')) + newExt;
    
    console.log(`Converting ${file} to ${newFile}`);
    
    const code = fs.readFileSync(file, 'utf-8');
    
    try {
      const result = babel.transformSync(code, {
        filename: file,
        presets: [
          ['@babel/preset-typescript', { isTSX, allExtensions: true }]
        ],
        retainLines: true, // Try to retain original line numbers
      });
      
      fs.writeFileSync(newFile, result.code);
      fs.unlinkSync(file); // Delete original
    } catch (e) {
      console.error(`Error transforming ${file}:`, e);
    }
  }
}
