const express = require('express');
const tsrouter = express();
const current = new Date();
tsrouter.get('/', (req, res)=>{
    res.json({
        timestamp : current.toString()
    });
});
module.exports = tsrouter;