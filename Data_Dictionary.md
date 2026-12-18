# Data Dictionary: RetailHub

## 1. Customers Collection

| Field | Type | Constraint | Description |
|---|---|---|---|
| customer_id | String | Primary identifier | Unique customer ID |
| customer_name | String | Required | Customer name |
| email | String | Unique | Customer email address |
| phone | String | Optional | Contact number |
| city | String | Optional | Customer location |
| registration_date | Date | Required | Registration date |

## 2. Products Collection

| Field | Type | Constraint | Description |
|---|---|---|---|
| product_id | String | Primary identifier | Unique product ID |
| product_name | String | Required | Product name |
| category | String | Required | Product category |
| price | Double | Positive value | Product selling price |
| stock_quantity | Integer | Non-negative | Available inventory |

## 3. Orders Collection

| Field | Type | Constraint | Description |
|---|---|---|---|
| order_id | String | Primary identifier | Unique order ID |
| customer_id | String | Reference | Associated customer |
| order_date | Date | Required | Date of transaction |
| products | Array | Required | Products purchased |
| total_amount | Double | Non-negative | Total order value |
| payment_status | String | Required | Payment status |

## 4. Embedded Product Fields in Orders

| Field | Type | Description |
|---|---|---|
| product_id | String | Purchased product identifier |
| quantity | Integer | Units purchased |
| price | Double | Price at the time of purchase |

## 5. Data Integrity Rules

- Customer IDs must uniquely identify customers.
- Product IDs must uniquely identify products.
- Order IDs must uniquely identify transactions.
- Each order must reference an existing customer.
- Product quantities must be positive.
- Product prices must be non-negative.
- Payment status must contain a valid status value.

**Note:** This data dictionary describes the proposed database design. Constraints are design requirements and have not been tested against a live database.
