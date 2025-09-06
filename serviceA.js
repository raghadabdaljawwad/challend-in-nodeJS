import axios from "axios";

async function callSum(a, b) {
  let attempts = 3;
  while (attempts--) {
    try {
      const res = await axios.get(`http://service-b:3001/sum?a=${a}&b=${b}`);
      return res.data;
    } catch (e) {
      if (attempts === 0) throw e;
      await new Promise(r => setTimeout(r, 1000)); 
    }
  }
}
