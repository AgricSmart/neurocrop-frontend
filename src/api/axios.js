import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000/api/v1', // Adjust as needed
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`, // Secure token
  },
});

export default axiosInstance;
