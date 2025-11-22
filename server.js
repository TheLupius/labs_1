import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/api/time', (req, res) => {
  res.json({ now: new Date().toISOString() });
});

app.listen(3000, () => console.log('Server running on 3000'));
