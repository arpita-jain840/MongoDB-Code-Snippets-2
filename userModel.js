const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['consumer', 'manufacturer'], default: 'consumer' },
  coins: { type: Number, default: 0 }, 
  plastic_footprint_total: { type: Number, default: 0 },
  history: [{ type: String }],
  suggestions_given: { type: Number, default: 0 }
});
