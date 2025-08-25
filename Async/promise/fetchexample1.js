const fetchProducts  = fetch('https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json');
console.log(fetchProducts);

fetchProducts.then(response => {
    console.log(`Response Status: ${response.status}`)
})
console.log("Started request…");