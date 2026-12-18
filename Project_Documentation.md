# Project Documentation: Retail Store Management System

## 1. Business Description

RetailHub is a fictional retail business that sells products directly to customers. The business requires a centralised database to maintain customer records, manage its product catalogue and track sales transactions.

The proposed database system uses MongoDB to organise and retrieve retail information efficiently.

## 2. Business Problem

Managing customer information, product details and order transactions separately can result in inconsistent records, difficulties in retrieving information and limited visibility into sales performance.

The project addresses these challenges by developing a structured database system that supports efficient data storage, retrieval and analysis.

## 3. Project Objectives

1. Design a database structure suitable for retail operations.
2. Store customer information systematically.
3. Maintain product and inventory records.
4. Record customer orders and associated transactions.
5. Retrieve information using MongoDB queries.
6. Analyse business data using aggregation operations.

## 4. Entities and Collections

### A. Customers

Stores information about individuals purchasing products from RetailHub.

**Attributes:**
- customer_id
- customer_name
- email
- phone
- city
- registration_date

### B. Products

Stores details of products available for sale.

**Attributes:**
- product_id
- product_name
- category
- price
- stock_quantity

### C. Orders

Stores customer purchase transactions.

**Attributes:**
- order_id
- customer_id
- order_date
- products
- total_amount
- payment_status

## 5. Entity Relationships

- One customer can place multiple orders.
- Each order belongs to one customer.
- One product can appear in multiple orders.
- An order can contain multiple products.

Customer and product references are maintained within the Orders collection.

## 6. Database Design

The project follows a document-oriented database structure.

The three primary collections are:

1. Customers
2. Products
3. Orders

MongoDB documents provide flexibility in storing records with different attributes and nested structures.

## 7. Expected Outcomes

The proposed system enables:

- Efficient customer record management.
- Product catalogue management.
- Order tracking and retrieval.
- Sales performance analysis.
- Customer purchase pattern analysis.
- Inventory-related information retrieval.

## 8. Technology

**Database:** MongoDB  
**Interface:** MongoDB Compass  
**Query Language:** MongoDB Query Language (MQL)

## 9. Academic Disclaimer

RetailHub is a fictional business developed exclusively for academic coursework. The project dataset and business records are illustrative and do not represent an actual retail organisation.
