setInterval(() => {
      let d = new Date();
      document.getElementById("demo").innerHTML =
        d.getHours() + ":" + d.getMinutes() + ":" + d.getSeconds();
}, 1000);

setTimeout(()=> {
    document.getElementById("wait").innerHTML = ' Hello'
}, 3000)