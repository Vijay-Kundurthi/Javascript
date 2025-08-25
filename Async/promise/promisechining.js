const fetchProducts  = fetch('https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/product.json');

// fetchProducts.then(response => response.json()).then((data) => {
//   console.log(data);
// });
fetchProducts
  .then((response) => {
    if (!response.ok) {
      throw new Error("HTTP Error: " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Couldnt get the product:" + error);
  });
console.log("Started request…");