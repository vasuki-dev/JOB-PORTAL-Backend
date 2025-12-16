import express from 'express';
const IndexRrouter=express.Router();

IndexRrouter.get('/getinfo',(req,res)=>{
    console.log('Hiiii its working');
});

export default IndexRrouter;