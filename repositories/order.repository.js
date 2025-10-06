const Order = require("../models/Order");
const Product = require("../models/Product");

class OrderRepository {
    // ✅ Lấy toàn bộ đơn hàng
    async getAllOrders() {
        return Order.find()
            .populate("user")
            .populate("products.product");
    }

    // ✅ Lấy đơn hàng theo ID
    async getOrderById(id) {
        return Order.findById(id)
            .populate("user")
            .populate("products.product");
    }

    // ✅ Tạo đơn hàng mới (tự động tính tổng tiền)
    async createOrder(orderData) {
        const { user, products } = orderData;

        if (!products || products.length === 0) {
            throw new Error("Products list cannot be empty");
        }

        // Lấy giá sản phẩm
        const productIds = products.map((p) => p.product);
        const selectedProducts = await Product.find({ _id: { $in: productIds } });

        // Tính tổng tiền
        const totalPrice = products.reduce((sum, item) => {
            const found = selectedProducts.find(
                (p) => p._id.toString() === item.product.toString()
            );
            return sum + (found ? found.price * item.quantity : 0);
        }, 0);

        // Gán tổng tiền vào orderData
        orderData.totalPrice = totalPrice;
        orderData.status = orderData.status || "pending";

        return Order.create(orderData);
    }

    // ✅ Cập nhật đơn hàng (tính lại tổng tiền nếu có thay đổi sản phẩm)
    async updateOrder(id, orderData) {
        if (orderData.products && orderData.products.length > 0) {
            const productIds = orderData.products.map((p) => p.product);
            const selectedProducts = await Product.find({ _id: { $in: productIds } });

            const totalPrice = orderData.products.reduce((sum, item) => {
                const found = selectedProducts.find(
                    (p) => p._id.toString() === item.product.toString()
                );
                return sum + (found ? found.price * item.quantity : 0);
            }, 0);

            orderData.totalPrice = totalPrice;
        }

        return Order.findByIdAndUpdate(id, orderData, { new: true });
    }

    // ✅ Xóa đơn hàng
    async deleteOrder(id) {
        return Order.findByIdAndDelete(id);
    }
}

module.exports = new OrderRepository();
