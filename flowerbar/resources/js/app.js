import './bootstrap';
import axios from 'axios';
axios.get('http://localhost:5000/api/products')
.then(response => console.log(response.data))
  .catch(error => console.error(error));
