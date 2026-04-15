const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
  fs.readdir(dir, function(err, list) {
    if (err) return callback(err);
    let pending = list.length;
    if (!pending) return callback(null);
    list.forEach(function(file) {
      file = path.resolve(dir, file);
      fs.stat(file, function(err, stat) {
        if (stat && stat.isDirectory()) {
          walk(file, function(err) {
            if (!--pending) callback(null);
          });
        } else {
          if (file.endsWith('.tsx') || file.endsWith('.ts')) {
             processFile(file);
          }
          if (!--pending) callback(null);
        }
      });
    });
  });
}

function processFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  content = content.replace(/\bUSD\b/g, 'INR');

  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Updated: ' + file);
  }
}

walk('./src', function(err) {
  if (err) throw err;
  console.log('Done replacement USD -> INR');
});
