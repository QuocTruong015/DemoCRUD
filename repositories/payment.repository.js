const Payment = require('../models/Payment');

class PaymentRepository {
    //get all payments
    async getAllPayments() {
        return Payment.find();
    }

    //get payment by id
    async getPaymentById(id) {
        return Payment.findById(id);
    }

    //create payment
    async createPayment(paymentData) {
        return Payment.create(paymentData);
    }

    //update payment
    async updatePayment(id, paymentData) {
        return Payment.findByIdAndUpdate(id, paymentData, { new: true });
    }

    //delete payment
    async deletePayment(id) {
        return Payment.findByIdAndDelete(id);
    }
}

module.exports = new PaymentRepository();