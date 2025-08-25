function myDisplayer(value) {
    document.getElementById('file').innerHTML = value;
}

// callback function
function getFile(callback) {
    const req = new XMLHttpRequest();
    req.onload = function() {
        if (req.status === 200) {
            callback(this.responseText)
        } else {
            callback('Error: ', req.status);
        }
    }
    req.open('GET', 'test.html');
    req.send();
}

const promise = new Promise((resolve, reject) => {
    const req = new XMLHttpRequest();
    req.onload = () => {
        if (req.status === 200) {
            resolve(req.responseText);
        } else {
            reject('Error: '+req.responseText)
        }
    }
    req.open('GET', 'test.html');
    req.send();
})
// getFile(myDisplayer);
promise.then(
    (data) => {myDisplayer(data)},
    (error) => {myDisplayer(error)}
);