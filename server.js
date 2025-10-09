import app from './src/app.js';
import connectDB from './src/config/db.js';


const port = process.env.PORT || 3000;

(async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is running port ${port}`)
    });
  } catch (error) {
    console.error('failed to start server:', error);
    process.exit(1);
  }
})();

