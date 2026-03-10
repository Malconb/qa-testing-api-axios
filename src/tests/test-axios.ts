const axios = require("axios");

const url = 'https://jsonplaceholder.typicode.com/posts';

async function testAxios() {
    try {
        console.log('Testing Axios GET request...');
        const response = await axios.get(url);
        console.log('Response:', response.data);
    } catch (err: any) {
        console.error("Error:", err.message);
    }
}

testAxios();
