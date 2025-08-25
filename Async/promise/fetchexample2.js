const fetchProducts  = fetch('https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json');

fetchProducts.then((response) => {
    const jsonPromise = response.json();
    jsonPromise.then(data => {
        console.log(data)
    })
})
console.log("Started request…");