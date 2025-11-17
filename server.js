import express from 'express'; import cors from 'cors';
const app = express(); app.use(cors()); app.use(express.json());
app.get('/health', (_,res)=>res.json({ ok:true }));
const PORT = process.env.PORT || 0; const server = app.listen(PORT, ()=>console.log(`Stub on http://localhost:${server.address().port}`));
