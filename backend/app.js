import  express from 'express';


const app = express();


app.get('/', (req, res) => {
    res.send(400);
})

export default app;