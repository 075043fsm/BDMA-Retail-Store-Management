
// BDMA Assignment 1
// RetailHub: Retail Store Management
// MongoDB Query Examples

use("RetailHub");

// 1. Display all customers
db.Customers.find();

// 2. Display all products
db.Products.find();

// 3. Display all orders
db.Orders.find();

// 4. Find customers from Delhi
db.Customers.find({ city: "Delhi" });

// 5. Find products priced above 500
db.Products.find({ price: { $gt: 500 } });

// 6. Find products with low inventory
db.Products.find({ stock_quantity: { $lt: 10 } });

// 7. Display orders sorted by date
db.Orders.find().sort({ order_date: -1 });

// 8. Count total customers
db.Customers.countDocuments();

// 9. Calculate total revenue from paid orders
db.Orders.aggregate([
  { $match: { payment_status: "Paid" } },
  {
    $group: {
      _id: null,
      total_revenue: { $sum: "$total_amount" }
    }
  }
]);

// 10. Calculate total sales by payment status
db.Orders.aggregate([
  {
    $group: {
      _id: "$payment_status",
      total_sales: { $sum: "$total_amount" },
      order_count: { $sum: 1 }
    }
  }
]);

// 11. Find the top 5 customers by spending
db.Orders.aggregate([
  { $match: { payment_status: "Paid" } },
  {
    $group: {
      _id: "$customer_id",
      total_spending: { $sum: "$total_amount" }
    }
  },
  { $sort: { total_spending: -1 } },
  { $limit: 5 }
]);

// 12. Calculate total quantity sold for each product
db.Orders.aggregate([
  { $unwind: "$products" },
  {
    $group: {
      _id: "$products.product_id",
      total_quantity_sold: {
        $sum: "$products.quantity"
      }
    }
  },
  { $sort: { total_quantity_sold: -1 } }
]);
