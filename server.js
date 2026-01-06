const express = require('express');
const app = express();
const time = require('./router/timestamproute');

app.use('/timestamp', time);
app.listen(3000,()=>{
    console.log('server is running');
})
