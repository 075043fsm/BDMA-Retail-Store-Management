# Database Schema Design

## 1. Database Information

| Parameter | Details |
|---|---|
| Database Name | RetailHub |
| Platform | MongoDB Atlas |
| Database Type | NoSQL |
| Structure | Document-oriented |
| Collections | Customers, Products, Orders |

## 2. Collection Structures

### A. Customers

Stores customer information.

| Field | Data Type | Description |
|---|---|---|
| customer_id | String | Unique customer identifier |
| customer_name | String | Customer's full name |
| email | String | Customer email |
| phone | String | Contact number |
| city | String | Customer's city |
| registration_date | Date | Registration date |

### B. Products

Stores product catalogue and inventory information.

| Field | Data Type | Description |
|---|---|---|
| product_id | String | Unique product identifier |
| product_name | String | Product name |
| category | String | Product category |
| price | Double | Product selling price |
| stock_quantity | Integer | Available stock |

### C. Orders

Stores customer purchase transactions.

| Field | Data Type | Description |
|---|---|---|
| order_id | String | Unique order identifier |
| customer_id | String | Reference to customer |
| order_date | Date | Transaction date |
| products | Array | Products purchased |
| total_amount | Double | Total order value |
| payment_status | String | Payment status |

## 3. Relationships

- Customers to Orders: One-to-Many.
- Orders to Products: Many-to-Many.
- Customer references are stored using customer_id.
- Product details are embedded in the products array within Orders.

## 4. Sample Document Structure

### Customers

    {
      "customer_id": "C001",
      "customer_name": "Aarav Sharma",
      "email": "aarav@example.com",
      "phone": "9876543210",
      "city": "Delhi"
    }

### Products

    {
      "product_id": "P001",
      "product_name": "Wireless Mouse",
      "category": "Electronics",
      "price": 799.00,
      "stock_quantity": 45
    }

### Orders

    {
      "order_id": "O001",
      "customer_id": "C001",
      "products": [
        {
          "product_id": "P001",
          "quantity": 2,
          "price": 799.00
        }
      ],
      "total_amount": 1598.00,
      "payment_status": "Paid"
    }

## 5. Design Considerations

The database uses separate collections for customers, products and orders to maintain organised records.

Product information is embedded within order documents to preserve transaction-level details, including the purchase price and quantity.

This structure supports efficient querying, filtering and aggregation of retail transactions.

---

**Note:** The sample documents are illustrative representations of the proposed database schema.
