const fetchProducts = async() => {
  const response = await fetch(
    "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json"
  );
  if (!response.ok) {
    throw new Error ('Error Unable to fetch the Products: ' +response.statusText)
  }
  return await response.json();
}

const createTable = async () => {
    try {
     // fetch products
      const products = await fetchProducts();
      // create a table
      const table = document.createElement('table');
      table.style.border = '1px solid black';
      table.style.borderCollapse = 'collapse';
      table.style.width = '80%';
      // create a header and row
      const thead = document.createElement('thead');
      const headerRow = document.createElement('tr');

      // Extract key for header from list of products
      const headers = Object.keys(products[0]);

      headers.forEach((headerText) => {
        const th = document.createElement('th');
        th.appendChild(document.createTextNode(headerText.toUpperCase()));
        th.style.padding = '8px';
        th.style.backgroundColor = '#caecefff';
        headerRow.appendChild(th);
      })

      thead.appendChild(headerRow);
      table.appendChild(thead);

      // create a table body
      const tableBody = document.createElement('tbody');
      products.forEach((product, index) => {
        const tableRow = document.createElement('tr');
        headers.forEach((headerLabel) => {
            const td = document.createElement('td');
            td.appendChild(document.createTextNode(product[headerLabel]));
            tableRow.appendChild(td);
        })
        tableBody.appendChild(tableRow);   
      })
      table.appendChild(tableBody);
      // Append table to the container
      const tableContainer = document.getElementById('table-container');
      tableContainer.appendChild(table);
    } catch (error) {
      console.log(error);
    }
   
}

createTable();