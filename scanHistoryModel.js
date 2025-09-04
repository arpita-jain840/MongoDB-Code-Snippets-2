const mongoose = require('mongoose');

const scanHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    barcode: {
        type: String,
        required: true
    },
    productName: String,
    brand: String,
    ecoscore: String,
    scannedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('ScanHistory', scanHistorySchema);
