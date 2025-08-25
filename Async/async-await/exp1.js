async function myDisplay() {
    const myPromise = new Promise((resolve, reject)=> {
        resolve('Successfull completed...')
    })
    console.log(await myPromise);
}

async function fetchProducts() {
  try {
    const productResponse = await fetch(
      "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/product.json"
    );
    if (!productResponse.ok) {
        throw new Error('Error: Unable to fetch the products : ' +productResponse.statusText)
    }
    const data = await productResponse.json();
    console.log(data[0]?.name)
  } catch (error) {
    console.error(error)
  }
}
fetchProducts();
myDisplay();