import axios from 'axios'
const FakeApi = async () => {
    const data = await axios.get('https://api.escuelajs.co/api/v1/products?offset=0&limit=25');
    return data;
}

export default FakeApi
