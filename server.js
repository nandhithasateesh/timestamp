const express = require('express');
const app = express();
app.get('/timestamp',(req, res) =>{
    res.send(new Date().toString());
})
app.listen(3000,()=>{
    console.log('server is running');
})
